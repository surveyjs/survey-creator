import {
  Action, AdaptiveActionContainer, Base, EventBase, IActionAppearance, ILocalizableString,
  ItemValue, LocalizableString, PageModel, PanelModel, Question,
  QuestionDropdownModel, QuestionHtmlModel, SurveyModel, property,
  Scope, settings as surveySettings, surveyLocalization
} from "survey-core";
import { ISurveyCreatorOptions } from "../../creator-settings";
import { editorLocalization } from "../../editorLocalization";
import { editableStringRendererName, isContentElement } from "../../utils/creator-utils";
import { ITranslationDropdownOwner } from "./translation-dropdown";
import { setSurveyJSONForPropertyGrid } from "../../property-grid/index";
import { propertyGridCss } from "../../property-grid-theme/property-grid";
import { StringEditorConnector } from "../string-editor";
import { showConfirmDialog } from "../../utils/confirm-dialog";
import { getDefaultLocaleName, isDefaultLocale } from "../../survey-helper";
import { TranslationCopiesMap } from "./translation-copies-map";
import { getTranslationElementByKey, getTranslationElementKey } from "./translation-tree-walk";
import { TranslationRowEqualizer } from "./translation-row-equalizer";
import { formatTranslationCount } from "./translation-table";
import { TranslationUntranslatedStrings } from "./translation-untranslated-strings";
import { TranslationDialogHost } from "./translation-dialog-host";
import { getTranslationCreatorOptions } from "./translation-creator-options";
import { removeTranslationSurface, setTranslationSurface } from "./translation-surface";
import { TranslationBase, TranslationGroup, TranslationItem, runItemsMachineTranslation } from "./translation";
import {
  createTranslationPanelButton, getTranslationActionsPanelJSON, getTranslationPanelButtonAppearance, setupTranslationButtonsPanel
} from "./translation-side-panel";
import { escapeHtml } from "../../utils/html";
import { TranslationElementStrings } from "./translation-element-strings";
import { SideBySideProgress } from "./translation-side-by-side-progress";
import { SideBySidePanes, panelHasTranslatableStrings } from "./translation-side-by-side-panes";

// The package entry exports this module with export *: the element strings dialog's model and its
// switch name moved to a file of their own and stay public through here.
export { TranslationElementStrings, translationStringsFilterName } from "./translation-element-strings";

// The language lists of the side panel: adds each language once, in order. The default language is never
// added: the source list puts it first itself, and it is never a target.
function addTranslationLocales(res: Array<string>, locales: Array<string>): Array<string> {
  locales.forEach(loc => {
    if (!isDefaultLocale(loc) && res.indexOf(loc) < 0) res.push(loc);
  });
  return res;
}
// survey-core workaround: the survey header has no title actions of its own (SurveyModel is not a
// SurveyElement), but the title components of every framework render the toolbar of any title owner
// whose hasTitleActions is set: the pane survey gets those members directly.
function setSurveyTitleToolbar(survey: SurveyModel, toolbar: AdaptiveActionContainer): void {
  Object.defineProperty(survey, "hasTitleActions", { get: (): boolean => true, configurable: true });
  Object.defineProperty(survey, "hasVisibleTitleActions", { get: (): boolean => true, configurable: true });
  survey.getTitleToolbar = (): AdaptiveActionContainer => toolbar;
}

// The list item of the target language dropdown: the language name and, at the right edge, how
// much of the survey is already translated into it. Set on the choices themselves and not as the
// question's itemComponent - the collapsed dropdown reads that one too (see
// QuestionDropdownModel.inputFieldComponentName) and it shows the language name alone.
export const translationLocaleItemComponentName = "svc-translation-locale-item";
// The popup of the source and target language dropdowns.
const translationLocalePopupClass = "svc-translation-locale-popup";
// The precomputed "14 / 56" of a language choice, absent when nothing is translated yet. Held as
// a reactive property of the choice, not a plain field: a recount usually leaves the choice list
// value-equal, so the question keeps the very ItemValues it already has and only their property
// change can reach the rendered list.
export const translationLocaleProgressName = "translationProgress";
export function getTranslationLocaleProgress(item: any): string {
  return !!item && typeof item.getPropertyValue === "function"
    ? item.getPropertyValue(translationLocaleProgressName) : undefined;
}

// The side panel below the language dropdowns (see getSideBySideSettingsSurveyJSON): a panel with
// the progress text and the translation buttons in its footer, then the "Actions" group with the
// CSV buttons that the standard mode has as well (see TranslationBase.setupCsvActionsPanel).
const translationProgressQuestionName = "translationProgress";
const translationButtonsPanelName = "translationButtons";

// The translation state of a target-pane element for the current target language:
// "none" - no used strings with a stored text (nothing to translate), "untranslated" - at
// least one used string has no stored target-locale text, "translated" - all of them do.
export type TranslationElementState = "none" | "untranslated" | "translated";

// The translate action of a target-pane element (see applyElementStateToAction): a white button
// with the trigger ring (showBorder), the same in every state.
const translateActionIconName = "icon-language";
const translateActionDoneIconName = "icon-check-16x16";
const translateActionAppearance: IActionAppearance = { style: "neutral", mode: "tertiary-surface", size: "small", showBorder: true };

export class TranslationSideBySide extends TranslationBase implements ITranslationDropdownOwner {
  @property() selectedPageName: string;
  @property() sourceSurvey: SurveyModel;
  @property() targetSurvey: SurveyModel;
  // The editing surface of the side-by-side mode: "form" - two design-mode survey copies
  // rendered side by side, "grid" - the strings grid with a source and a target column.
  // Changing it rebuilds the surface in place on the same model, so the locales chosen in
  // the property grid survive the switch.
  @property({ defaultValue: "form" }) view: "form" | "grid";

  // How the two panes of the form view are arranged: "horizontal" - the source pane left of
  // the target pane, "vertical" - the source pane above the target pane. Follows the creator's
  // translationFormViewOrientation option; the grid view ignores it.
  @property({ defaultValue: "horizontal" }) orientation: "horizontal" | "vertical";

  // The bridge between the real survey strings and their copies in the two panes; the target
  // copy is the editable one.
  private copiesMap = new TranslationCopiesMap();
  // Keeps the settings survey's onValueChanged from writing back the values the model pushes into it.
  private readonly updatingSettingsSurvey = new Scope();
  // The real survey's localizable string behind the editable string the user focused last -
  // a cell of the strings grid or an inline string editor of the form view's target pane. Used to
  // restore the selection (or at least the page) when the view changes.
  private selectedLocString: ILocalizableString;
  // ITranslationDropdownOwner: the shared collapse state of the flattened dropdown/tagbox
  // choice lists, keyed by the question name - the panes must expand/collapse together.
  private choicesCollapsedState: { [questionName: string]: boolean } = {};
  public onChoicesCollapsedChanged = new EventBase<Base, any>();
  // Keeps the paired rows of the two panes the same height (see SideBySidePanes.setupRowEqualization).
  public readonly rowEqualizer = new TranslationRowEqualizer();
  // The counts: the used-strings tree, the language progress and the per-element counts.
  private readonly progress = new SideBySideProgress({
    createUsedStringsRoot: (): TranslationGroup => this.createUsedStringsRoot(),
    isItemTranslated: (item: TranslationItem, locale: string): boolean => this.isItemTranslated(item, locale)
  });
  // How the two survey copies are built and what keeps them aligned: the row equalizer's nodes, the
  // lazy row pairs and the scroll mirroring. The copies themselves are sourceSurvey / targetSurvey.
  // After rowEqualizer: the panes read it.
  private readonly panes = new SideBySidePanes({
    createSurvey: (reason: string, onCreated: (survey: SurveyModel) => void): SurveyModel =>
      this.options.createSurvey({}, reason, this, (survey: SurveyModel): void => {
        this.makeSurveyIdSpaceUnique(survey);
        onCreated(survey);
      }),
    dropdownOwner: this,
    rowEqualizer: this.rowEqualizer,
    isScrollMirrorEnabled: (): boolean => this.isScrollMirrorEnabled,
    setupSourceSurvey: (survey: SurveyModel): void => this.setupSourceSurvey(survey),
    setupTargetSurvey: (survey: SurveyModel): void => this.setupTargetSurvey(survey)
  });

  constructor(survey: SurveyModel, options: ISurveyCreatorOptions = null, view: "form" | "grid" = "form",
    orientation: "horizontal" | "vertical" = "horizontal") {
    super(survey, options, true);
    // Directly: applyView is for later view switches, the plugin resets the fresh model itself.
    this.setPropertyValueDirectly("view", view);
    this.orientation = orientation;
    this.useSourceTargetColumns = this.isSideBySideGrid;
    // The form view maps every localizable string of the survey copies; the grid view keeps
    // the default ("used strings only") and lets the user switch via the toolbar dropdown.
    // Set directly: the property's onSet would build the tree here, before the owner sets the
    // callbacks and the read-only flag the tree depends on - the owner resets the model itself.
    if (!this.isSideBySideGrid) {
      this.setPropertyValueDirectly("showAllStrings", true);
    }
  }
  public get isSideBySide(): boolean {
    return true;
  }
  // The class of the element the two panes live in: their arrangement and, when no target
  // language is selected, the source-pane-only layout.
  public get sideBySideRootCss(): string {
    let css = "st-side-by-side";
    if (this.orientation === "vertical") css += " st-side-by-side--vertical";
    if (!this.targetSurvey) css += " st-side-by-side--no-target";
    return css;
  }
  // In the grid view the page filtering (filteredPage) and the all/used strings filter work
  // as in the standard mode.
  public get isSideBySideGrid(): boolean {
    return this.view === "grid";
  }
  // The strings grid of the base class is the grid view's surface; the form view renders
  // the survey copies instead.
  protected get hasStringsSurveyUI(): boolean {
    return this.isSideBySideGrid;
  }
  // How the grid was left for the form view: on "All Pages" it comes back on "All Pages".
  private gridLeftOnAllPages: boolean = false;
  protected onSurveyReplaced(): void {
    super.onSurveyReplaced();
    this.gridLeftOnAllPages = false;
    // The "Untranslated strings" dialog lists the strings of the survey it was opened over.
    this.hideUntranslatedStringsDialog();
  }
  // The side-by-side property grid: a form/grid view switcher, the source and target language
  // dropdowns, the progress of the target language with the translation buttons, and the CSV
  // actions (the standard mode shows its locales matrix instead).
  // Runs in the base constructor, before the fields of this class are set: the buttons are created
  // when the panels first ask for them (see getSettingsActions).
  protected createSettingsSurvey(): SurveyModel {
    const json = this.getSideBySideSettingsSurveyJSON();
    // titleLocationLeft = false: the language dropdown titles sit on top of the editors,
    // as in the designer's property grid.
    setSurveyJSONForPropertyGrid(json, true, false);
    const res = this.options.createSurvey(json, "translation_settings", this, (survey: SurveyModel): void => {
      survey.css = propertyGridCss;
      // The page plays the role of a property grid category content, as in the designer.
      survey.css.page.root += " spg-panel__content";
      // The rows are children of the page content, not of the page root, so the gap between
      // them belongs there - the designer's property grid spaces its category rows the same
      // way (see .spg-container--multi-page .spg-page__content).
      survey.css.page.content += " st-language-settings__content";
      this.setupSettingsPanels(survey);
    });
    res.onValueChanged.add((sender, options) => {
      if (this.updatingSettingsSurvey.isActive || this.isDisposed) return;
      if (options.name === "viewMode") {
        this.view = options.value === "grid" ? "grid" : "form";
      }
      if (options.name === "sourceLocale") {
        this.sourceLocale = this.getLocaleFromSettingValue(options.value);
      }
      if (options.name === "targetLocale") {
        this.targetLocale = this.getLocaleFromSettingValue(options.value);
      }
    });
    return res;
  }
  private getSideBySideSettingsSurveyJSON(): any {
    return {
      elements: [
        {
          type: "buttongroup",
          name: "viewMode",
          title: editorLocalization.getString("ed.translationView"),
          choices: [
            { value: "form", text: editorLocalization.getString("ed.translationSideBySideViewForm") },
            { value: "grid", text: editorLocalization.getString("ed.translationSideBySideViewGrid") }
          ]
        },
        {
          type: "dropdown",
          name: "sourceLocale",
          title: editorLocalization.getString("ed.translationSourceLanguage"),
          allowClear: false
        },
        {
          type: "dropdown",
          name: "targetLocale",
          title: editorLocalization.getString("ed.translationTargetLanguage"),
          // The target language is optional: clearing it stops the translation editing
          // (no target pane, no target column).
          allowClear: true
        },
        {
          type: "panel",
          name: translationButtonsPanelName,
          // The progress text, filled by updateTranslationProgress. It is empty without a target
          // language: the question stays, since the panel and its buttons are shown only while one
          // of its elements is.
          elements: [{ type: "html", name: translationProgressQuestionName }]
        },
        getTranslationActionsPanelJSON()
      ]
    };
  }
  // The two panels of the side panel render their buttons as their footer actions.
  private setupSettingsPanels(survey: SurveyModel): void {
    setupTranslationButtonsPanel(survey, translationButtonsPanelName, () => this.getSettingsActions().translation);
    this.setupCsvActionsPanel(survey);
    survey.onUpdateQuestionCssClasses.add((_, options) => {
      if (options.question.name === translationProgressQuestionName) options.cssClasses.root += " st-language-settings__progress";
      // The language lists: their items keep the drop item's own 12px at the inline end, which
      // every other creator popup list widens (see translation.scss).
      if (options.question.name === "sourceLocale" || options.question.name === "targetLocale") {
        options.cssClasses.popup += " " + translationLocalePopupClass;
      }
    });
  }
  // The buttons of the side panel: Autotranslate all, Translate manually and Clear all below the
  // progress text, then the CSV import and download. Their states follow the counts, the locales and
  // the read-only state (see updateSettingsActions).
  private settingsActionsValue: { translation: Array<Action>, csv: Array<Action> };
  private autoTranslateAllAction: Action;
  private translateManuallyAction: Action;
  private clearAllAction: Action;
  public getSettingsActions(): { translation: Array<Action>, csv: Array<Action> } {
    return this.getActionsOnce(() => this.settingsActionsValue, () => {
      const create = createTranslationPanelButton;
      const panelButtonAppearance = getTranslationPanelButtonAppearance;
      this.autoTranslateAllAction = create("svc-translation-auto-translate-all", "ed.translateUsigAI",
        panelButtonAppearance("brand", "primary"), () => this.autoTranslateAll());
      this.autoTranslateAllAction.visible = this.options.getHasMachineTranslation();
      this.translateManuallyAction = create("svc-translation-translate-manually", "ed.translationTranslateManually",
        panelButtonAppearance("brand", "secondary"), () => this.showUntranslatedStringsDialog());
      this.clearAllAction = create("svc-translation-clear-all", "ed.translationClearAll",
        panelButtonAppearance("neutral", "secondary"), () => this.clearTargetLocaleStrings());
      this.settingsActionsValue = {
        translation: [this.autoTranslateAllAction, this.translateManuallyAction, this.clearAllAction],
        csv: this.getCsvActions()
      };
      this.updateSettingsActions();
    }) || { translation: [], csv: [] };
  }
  public getSettingsAction(id: string): Action {
    const actions = this.getSettingsActions();
    return actions.translation.concat(actions.csv).filter(action => action.id === id)[0];
  }
  // There is something to translate into: a target language that differs from the source one.
  public get canTranslateManually(): boolean {
    const target = this.targetLocale || "";
    return !this.isEditingReadOnly && !!target && target !== (this.sourceLocale || "");
  }
  private updateSettingsActions(): void {
    if (!this.settingsActionsValue || this.isDisposed) return;
    const target = this.targetLocale || "";
    const progress = !!target && !!this.survey ? this.getTranslationProgress(target) : { translated: 0, total: 0 };
    // Something it can send: an untranslated used string with a text to translate from (a source
    // other than the default language falls back to nothing). Not while a request is pending.
    const source = this.sourceLocale || "";
    this.autoTranslateAllAction.enabled = this.canTranslateManually && !this.isAutoTranslating && progress.translated < progress.total &&
      this.getUsedStringsItems().some(item => this.isAutoTranslatable(item, source, target));
    this.translateManuallyAction.enabled = this.canTranslateManually;
    this.clearAllAction.enabled = !this.isEditingReadOnly && progress.translated > 0;
  }
  protected onEditingReadOnlyChanged(): void {
    super.onEditingReadOnlyChanged();
    // A reset applies the read-only state to the surveys it rebuilds, and refreshes the buttons once
    // it ends (see reset): a refresh here would count over the used-strings tree the reset drops.
    if (!this.resetting.isActive) {
      this.updateSettingsActions();
    }
  }
  // Pushes the model state (view, locales and the locale choice lists) into the settings survey.
  // Called on activation and on every related model property change.
  public updateSettingsSurveyValues(): void {
    const survey = this.settingsSurvey;
    if (!survey || this.isDisposed) return;
    this.updatingSettingsSurvey.run(() => {
      const source = this.sourceLocale || "";
      const target = this.targetLocale || "";
      this.updateSourceLocaleQuestion(<QuestionDropdownModel>survey.getQuestionByName("sourceLocale"), source, target);
      this.updateTargetLocaleQuestion(<QuestionDropdownModel>survey.getQuestionByName("targetLocale"), target, source);
      const viewQuestion = survey.getQuestionByName("viewMode");
      if (!!viewQuestion) viewQuestion.value = this.view;
      this.updateTranslationProgress();
    });
  }
  // The languages the survey has translations for: every locale with at least one stored string.
  // The default language is not one of them - it is what the translations are measured against,
  // not a translation. The set of languages that can be translated into is wider, see
  // getTargetLocales.
  private getTranslatedLocales(): Array<string> {
    if (!this.survey) return [];
    // The callback (the public onTranslationLocaleInitiallySelected event) is asked about the translations only.
    const isVisible = this.localeInitialVisibleCallback;
    return addTranslationLocales([], this.survey.getUsedLocales()).filter(loc => !isVisible || isVisible(loc));
  }
  // The whole-survey used-strings tree, cached between text edits (see SideBySideProgress).
  protected getUsedStringsRoot(): TranslationGroup {
    return this.progress.getUsedStringsRoot();
  }
  public getUsedStringsItems(): Array<TranslationItem> {
    return this.progress.getUsedStringsItems();
  }
  // Public since v3.3.0.
  public isItemTranslated(item: TranslationItem, locale: string): boolean {
    return !!this.getTargetText(item, locale);
  }
  public getTranslationProgress(locale: string, items?: Array<TranslationItem>): { translated: number, total: number } {
    return this.progress.getTranslationProgress(locale, items);
  }
  // The full refresh: the used strings may differ from the cached tree, so it is dropped first.
  public resetTranslationCounters(): void {
    this.progress.resetUsedStringsCache();
    this.updateTranslationCounters();
  }
  // Everything counted over the used strings: the per-language counters of the target dropdown
  // and the progress text and buttons of the current target language.
  private updateTranslationCounters(): void {
    if (this.isDisposed || !this.survey) return;
    this.refreshTargetLocaleChoices();
    this.updateTranslationProgress();
  }
  // The grid view's page filter narrows what the grid shows, never what Clear all and the CSV download
  // cover: they work on a tree over the whole survey then (see getBulkOperationsRoot).
  protected get isBulkScopeWiderThanGrid(): boolean {
    return !!this.filteredPage;
  }
  // The CSV download lists every string, the ones without a text too, whatever strings the grid view
  // shows. The form view shows them all anyway.
  protected get exportsAllStrings(): boolean {
    return true;
  }
  // Clear all: the language keeps being translated - it loses its texts and starts from zero, after
  // the confirmation alert. The deletion covers the whole survey and is one undo transaction (see
  // deleteLocaleStrings).
  // The collaboration plugin's translation guard does not see it: the guard hooks the removal of a
  // row of the multiple-languages locales matrix, and this mode has no such matrix.
  public clearTargetLocaleStrings(): void {
    const locale = this.targetLocale || "";
    if (!locale || this.isDisposed || this.isEditingReadOnly || !surveySettings.showDialog) return;
    // The alert only needs the creator's root element; the options carry it in tests as well.
    showConfirmDialog(this.options, {
      category: "danger",
      iconName: "icon-delete-24x24",
      title: editorLocalization.getString("ed.translationClearAllTitle"),
      message: editorLocalization.getString("ed.translationClearAllMessage"),
      applyText: editorLocalization.getString("pe.clear"),
      // survey-core's own "Cancel": the creator has no string of its own for it.
      cancelText: surveyLocalization.getString("cancel", editorLocalization.currentLocale),
      showCloseButton: false,
      onApply: (): boolean => {
        if (!this.isDisposed && (this.targetLocale || "") === locale) {
          this.deleteLocaleStrings(locale);
          // The target language stays selected, so the panes keep editing it - they are rebuilt
          // over the survey that has no texts for it anymore.
          if (!this.isSideBySideGrid) {
            this.rebuildInstances();
          }
        }
        return true;
      },
      onCancel: (): void => { }
    });
  }
  // Autotranslate all: every used string of the survey that has no text in the target language is
  // sent to the creator's machine translation (onMachineTranslate), from the source language. The
  // results are written in one undo transaction, and the panes, the grid and the counts are
  // refreshed once.
  // While a request is pending the button is disabled: a second click would send (and pay for) the
  // same strings again. A locale switch releases it, so a handler that never answers does not keep
  // the button disabled for good.
  private isAutoTranslating: boolean = false;
  public autoTranslateAll(): void {
    if (this.isDisposed || !this.canTranslateManually || this.isAutoTranslating) return;
    const source = this.sourceLocale || "";
    const target = this.targetLocale || "";
    const items = this.getStringsToAutoTranslate();
    if (items.length === 0) return;
    const survey = this.survey;
    const results: Array<{ item: TranslationItem, text: string }> = [];
    this.setAutoTranslating(true);
    runItemsMachineTranslation(this.options, items, source, target,
      (item: TranslationItem, text: string): void => { results.push({ item: item, text: text }); },
      (): void => {
        this.setAutoTranslating(false);
        // A survey replaced while the request was pending: the strings belong to the old one.
        if (this.survey === survey)this.applyAutoTranslation(target, results);
      });
  }
  private setAutoTranslating(val: boolean): void {
    if (this.isAutoTranslating === val) return;
    this.isAutoTranslating = val;
    this.updateSettingsActions();
  }
  // The used strings of the whole survey with a text to translate from and none in the target
  // language: the ones the progress text counts as not translated. Collected over a fresh tree -
  // the cached one is kept over text edits (see SideBySideProgress.getUsedStringsRoot).
  public getStringsToAutoTranslate(): Array<TranslationItem> {
    const source = this.sourceLocale || "";
    const target = this.targetLocale || "";
    if (!target || source === target || !this.survey) return [];
    return this.createUsedStringsRoot().allLocItems.filter(item => this.isAutoTranslatable(item, source, target));
  }
  // A string Autotranslate all sends: no text in the target language, a text to translate from in the source one.
  private isAutoTranslatable(item: TranslationItem, source: string, target: string): boolean {
    return !this.isItemTranslated(item, target) && !!item.getTextToTranslateFrom(source);
  }
  private applyAutoTranslation(target: string, results: Array<{ item: TranslationItem, text: string }>): void {
    if (this.isDisposed || results.length === 0) return;
    this.runWithoutSurveyReaction(() => {
      this.options.startUndoRedoTransaction("Auto-translate strings: " + target);
      try {
        results.forEach(res => this.performItemLocTextAction(res.item, target, res.text));
      } finally {
        this.options.stopUndoRedoTransaction();
      }
    });
    // The surfaces follow in one go: the grid's cells, or the panes' copies of the written strings
    // (a pane rebuild would lose the scroll position).
    if (this.isSideBySideGrid) {
      this.updateStringsSurveyData();
    } else if (!!this.sourceSurvey) {
      this.syncing.run(() => results.forEach(res => this.copiesMap.mirrorIntoCopies(res.item.locString)));
      this.onPaneTextChanged();
    }
    // An open dialog shows the written texts too: the writes above bypass the change notifications
    // it follows.
    if (!!this.untranslatedStringsModel)this.untranslatedStringsModel.updateStringsSurveyData();
    if (!!this.elementStringsModel)this.elementStringsModel.updateMatrixData();
    this.resetTranslationCounters();
    this.updateElementTranslationStates();
  }
  // Bulk write operations (CSV import, apply-translations, locale deletion) run through
  // runWithoutSurveyReaction and refresh the counters once via the reset that follows;
  // a single string edit refreshes them immediately.
  private readonly bulkTextAction = new Scope();
  public runWithoutSurveyReaction(fn: () => void): void {
    this.bulkTextAction.run(() => super.runWithoutSurveyReaction(fn));
  }
  public performItemLocTextAction(item: TranslationItem, locale: string, newText: string): void {
    super.performItemLocTextAction(item, locale, newText);
    if (!this.bulkTextAction.isActive) {
      // A default-language edit moves the denominator of every count (it can add a used string),
      // so the tree is rebuilt then. Any other edit moves the counters of the edited language
      // alone, over the tree that is already there.
      if (isDefaultLocale(locale)) {
        this.resetTranslationCounters();
      } else {
        this.updateTargetLocaleProgress(locale);
        if ((this.targetLocale || "") === locale) {
          this.updateTranslationProgress();
        }
      }
      this.updateElementTranslationStates();
    }
  }
  private get translationProgressQuestion(): QuestionHtmlModel {
    const survey = this.settingsSurvey;
    return !!survey ? <QuestionHtmlModel>survey.getQuestionByName(translationProgressQuestionName) : undefined;
  }
  // The progress text: how many of the survey's used strings the target language already has a text
  // for - plain text, not a link. Empty without a target language. The buttons below it follow the
  // same counts.
  public get translationProgressText(): string {
    const locale = this.targetLocale || "";
    if (!locale || !this.survey) return "";
    const progress = this.getTranslationProgress(locale);
    return editorLocalization.getString("ed.translationProgress")["format"](progress.translated, progress.total);
  }
  public updateTranslationProgress(): void {
    if (this.isDisposed) return;
    const question = this.translationProgressQuestion;
    if (!!question) {
      question.html = escapeHtml(this.translationProgressText, false);
    }
    this.updateSettingsActions();
  }
  // Puts the input focus into the open dialog's editor of a string (#8075): the dialog does it for
  // its first untranslated string when it opens (see showElementStringsDialog).
  public focusElementStringsItem(locStr: ILocalizableString): void {
    if (!locStr || !this.elementStringsModel) return;
    // A shown dialog focuses its first focusable element a moment later (the Used / All Strings
    // switch), and that would take the focus from a cell rendered and focused before it. Aimed at
    // the cell's input, the dialog's own focus lands where the request does - and the dialog still
    // gives the focus back to where it was when it closes.
    const inputId = this.elementStringsModel.getItemInputId(locStr);
    const popup = this.elementStringsDialog.popup;
    if (!!popup && !!inputId) {
      popup.model.focusFirstInputSelector = "[id=\"" + inputId + "\"]";
    }
    this.elementStringsModel.focusItem(locStr);
  }
  // Active while the base reset rebuilds the tree and the grid (see onEditingReadOnlyChanged).
  private readonly resetting = new Scope();
  public reset(alwaysReset: boolean = true): void {
    this.resetting.run(() => super.reset(alwaysReset));
    // Refreshes the counts and the side panel buttons, the read-only state included.
    this.resetTranslationCounters();
    this.updateElementTranslationStates();
  }
  // The form view's per-element indicator: every target-pane element with a title row (the
  // survey, pages, panels with strings, questions) shows the translation state of the strings
  // its translate action covers - the element's own strings, including the ones reachable
  // only through its strings dialog (matrix column choices, validators, survey-level
  // strings), but not the nested elements, which show indicators of their own. Counts are keyed
  // by the element type and name, so a pane copy and its real-survey element resolve to the
  // same entry (see SideBySideProgress.computeElementCounts).
  private elementStateActions: { [key: string]: Action } = {};
  public getElementTranslationState(element: Base): TranslationElementState {
    return this.getStateFromCounts(this.progress.getElementCounts(element));
  }
  // The number the button shows: the strings of the element that have no target text yet.
  public getElementUntranslatedCount(element: Base): number {
    const counts = this.progress.getElementCounts(element);
    return !!counts ? counts.total - counts.translated : 0;
  }
  public updateElementTranslationStates(): void {
    if (this.isDisposed || this.isSideBySideGrid || !this.survey) return;
    // The indicators live on the target pane's title actions - with no target language there is
    // no pane to carry them and no language to measure the strings against.
    if (!this.targetLocale) {
      this.progress.clearElementCounts();
      return;
    }
    this.progress.updateElementCounts(this.targetLocale);
    for (const key in this.elementStateActions) {
      this.applyElementStateToAction(this.elementStateActions[key], key);
    }
  }
  private getStateFromCounts(counts: { translated: number, total: number }): TranslationElementState {
    if (!counts || counts.total === 0) return "none";
    if (counts.translated < counts.total) return "untranslated";
    return "translated";
  }
  // The button carries the element's state itself, with a css modifier per state:
  // - none: the language icon alone;
  // - untranslated: the progress "translated/total" and no icon;
  // - translated: the language icon followed by a check. The check is the action's marker icon
  //   (the trailing icon every action renderer draws), so the standard action renderer of every
  //   framework shows both glyphs.
  // It renders without a visible title in two of the three states, so the tooltip is also its
  // accessible name - it follows the state.
  private applyElementStateToAction(action: Action, key: string): void {
    const counts = this.progress.getElementCountsByKey(key);
    const state = this.getStateFromCounts(counts);
    const isProgress = state === "untranslated";
    const untranslated = isProgress ? counts.total - counts.translated : 0;
    action.title = isProgress ? formatTranslationCount(counts.translated, counts.total) : "";
    action.showTitle = isProgress;
    action.iconName = isProgress ? undefined : translateActionIconName;
    action.markerIconName = state === "translated" ? translateActionDoneIconName : undefined;
    action.tooltip = isProgress
      ? editorLocalization.getString("ed.translationStateUntranslated")["format"](untranslated)
      : editorLocalization.getString(state === "translated" ? "ed.translationStateAllTranslated" : "ed.translationStateNothingToTranslate");
    action.css = "svc-translation-state svc-translation-state--" + state;
  }
  private updateSourceLocaleQuestion(question: QuestionDropdownModel, selected: string, excluded: string): void {
    if (!question) return;
    question.choices = this.createLocaleChoices(this.getSourceLocales(), selected, excluded);
    question.value = this.toLocaleSettingValue(selected);
  }
  private updateTargetLocaleQuestion(question: QuestionDropdownModel, selected: string, excluded: string): void {
    if (!question) return;
    this.updateTargetLocaleChoices(question, selected, excluded);
    // No target language selected: the dropdown holds no value and renders its placeholder.
    if (!selected) {
      question.clearValue();
    } else {
      question.value = selected;
    }
  }
  // The choice list of the target dropdown: every pickable language with the share of the survey
  // already translated into it, counted over the whole-survey used strings. Counted here, once
  // for the whole list (the item component only renders the text), and the list opens with the
  // languages that have something translated first.
  private updateTargetLocaleChoices(question: QuestionDropdownModel, selected: string, excluded: string): void {
    if (!question) return;
    const items = this.getUsedStringsItems();
    const progressTexts: { [key: string]: string } = {};
    const choices = this.getPickableLocales(this.getTargetLocales(), selected, excluded)
      .map(loc => {
        const choice = new ItemValue(this.toLocaleSettingValue(loc), this.getLocaleName(loc));
        const text = this.progress.getLocaleProgressText(loc, items);
        if (!!text) {
          progressTexts[choice.value] = text;
        }
        return choice;
      });
    choices.sort((a: ItemValue, b: ItemValue) => {
      const aStarted = !!progressTexts[a.value];
      const bStarted = !!progressTexts[b.value];
      if (aStarted !== bStarted) return aStarted ? -1 : 1;
      return (a.text || "").localeCompare(b.text || "");
    });
    // The list is replaced only when the languages themselves change - a recount alone must keep
    // the very ItemValues the dropdown renders. Assigning an equivalent list would build fresh
    // ItemValues, and the question would still render the old ones: it keeps its visibleChoices
    // when the new list is value-equal to them (updateVisibleChoices), and the counter is not
    // part of a choice's value. The counters reach the list as a property change of those items.
    if (this.getLocaleChoicesKey(choices) !== this.getLocaleChoicesKey(question.choices)) {
      question.choices = choices;
    }
    question.choices.forEach((choice: ItemValue) => {
      choice.setPropertyValue(translationLocaleProgressName, progressTexts[choice.value]);
      choice.component = translationLocaleItemComponentName;
    });
  }
  private getLocaleChoicesKey(choices: Array<ItemValue>): string {
    return (choices || []).map((choice: ItemValue) => choice.value + "|" + choice.text).join("\n");
  }
  // The counts and the order are kept current as the survey is translated - not recomputed when
  // the list opens: a dropdown locks its visible choices while its popup is shown
  // (isLockVisibleChoices), so a refresh made on opening would never reach the rendered list.
  public refreshTargetLocaleChoices(): void {
    const question = this.targetLocaleQuestion;
    if (!question || this.isDisposed) return;
    this.updatingSettingsSurvey.run(() => {
      this.updateTargetLocaleChoices(question, this.targetLocale || "", this.sourceLocale || "");
    });
  }
  private get targetLocaleQuestion(): QuestionDropdownModel {
    const survey = this.settingsSurvey;
    return !!survey ? <QuestionDropdownModel>survey.getQuestionByName("targetLocale") : undefined;
  }
  // The single-language counterpart of the refresh above, for an edit that can only move one
  // language's counter.
  private updateTargetLocaleProgress(locale: string): void {
    const question = this.targetLocaleQuestion;
    if (!question || this.isDisposed) return;
    const choice = ItemValue.getItemByValue(question.choices, this.toLocaleSettingValue(locale));
    const text = this.progress.getLocaleProgressText(locale, this.getUsedStringsItems());
    // A language that has just got its first translation (or lost its last one) moves between
    // the two groups of the list, so the whole list is rebuilt then.
    if (!choice || !getTranslationLocaleProgress(choice) !== !text) {
      this.refreshTargetLocaleChoices();
      return;
    }
    choice.setPropertyValue(translationLocaleProgressName, text);
  }
  // Each dropdown's list hides the language selected in the other one, except its own selection.
  // An empty locale excludes nothing: the default language is a source-only entry, and an empty
  // target is not a language at all.
  private getPickableLocales(locales: Array<string>, selected: string, excluded: string): Array<string> {
    return locales.filter(loc => !excluded || loc !== excluded || loc === selected);
  }
  private createLocaleChoices(locales: Array<string>, selected: string, excluded: string): Array<ItemValue> {
    return this.getPickableLocales(locales, selected, excluded)
      .map(loc => new ItemValue(this.toLocaleSettingValue(loc), this.getLocaleName(loc)));
  }
  // The choice list of the source dropdown - the languages that have something to translate from:
  // the default language first, then the ones the survey stores strings for. The currently
  // selected source is kept even when it loses its last string (an undo, a CSV import), so the
  // dropdown never holds a value without a matching choice.
  private getSourceLocales(): Array<string> {
    return addTranslationLocales([""], this.getTranslatedLocales().concat([this.sourceLocale]));
  }
  // The choice list of the target dropdown - every language that can be translated into: the
  // supported locales plus the ones the survey already uses, so a translation can be started for
  // a language with no strings yet (unlike getTranslatedLocales). The default language is never
  // a target: it is the reference the translations are measured against.
  private getTargetLocales(): Array<string> {
    const locales = this.getSurveyLocales()[0].map((item: ItemValue) => <string>item.value);
    return addTranslationLocales([], !!this.survey ? locales.concat(this.survey.getUsedLocales()) : locales);
  }
  // The default locale is stored as "" on the model; the settings survey dropdowns need a
  // non-empty value for it (an empty dropdown value would render as "no selection").
  private toLocaleSettingValue(locale: string): string {
    return locale || getDefaultLocaleName();
  }
  private getLocaleFromSettingValue(value: any): string {
    return !value || value === getDefaultLocaleName() ? "" : <string>value;
  }
  protected onPropertyValueChanged(name: string, oldValue: any, newValue: any) {
    super.onPropertyValueChanged(name, oldValue, newValue);
    if (name === "view") {
      this.applyView();
      this.updateSettingsSurveyValues();
    }
    if (name === "sourceLocale" || name === "targetLocale") {
      // The target pane exists only while a language is being translated, so a change that flips
      // the presence of a target creates or drops it - along with the copies mapping, which knows
      // which strings are editable. A switch between two languages only re-locales the copies.
      // The instances may not be built yet (the plugin sets the locales before it builds them).
      if (name === "targetLocale" && !oldValue !== !newValue && this.isSideBySideForm && !!this.sourceSurvey) {
        this.rebuildInstances();
      } else {
        this.updateInstanceLocales();
        if (name === "sourceLocale") {
          this.refreshUntranslatedTexts();
        }
        // The dialog survives a switch between two languages: it edits the real survey, and its
        // matrix follows the new locales.
        if (!!this.elementStringsModel) {
          this.elementStringsModel.updateLocales(this.sourceLocale, this.targetLocale);
        }
      }
      this.updateSettingsSurveyValues();
      // The "Untranslated strings" dialog lists the strings of the languages it was opened for.
      this.hideUntranslatedStringsDialog();
      this.setAutoTranslating(false);
      if (name === "targetLocale") {
        // Nothing left to translate into - the open dialog has no target column anymore.
        if (!newValue) {
          this.hideElementStringsDialog();
        }
        this.updateElementTranslationStates();
      }
    }
    if (name === "readOnly") {
      this.updateSettingsActions();
    }
    if (name === "selectedPageName") {
      this.updateInstancePages();
      // The rows of the previous page leave the DOM - their pairs are dropped.
      this.rowEqualizer.scheduleUpdate();
    }
    if (name === "orientation") {
      this.panes.updateScrollMirror();
    }
  }
  // Rebuilds the editing surface after a view change: the grid view builds the strings grid
  // over the current survey, the form view builds the two survey copies.
  private applyView(): void {
    if (this.isDisposed) return;
    this.useSourceTargetColumns = this.isSideBySideGrid;
    if (this.isSideBySideGrid) {
      // Read while root is still the form view's tree.
      const entry = this.getGridEntryPages();
      this.disposeInstances();
      // Back on All Pages, the group of the page the panes showed is expanded; on the first entry it
      // is the only one. A grid scoped to the page shows that group alone, with no header (see
      // TranslationTable.isSingleGroup), so nothing is stored for it (the same as applySelectionToGrid's
      // choice between the two).
      const toAllPages = this.gridLeftOnAllPages || !entry.filterPage;
      if (toAllPages && !!entry.groupPageName)this.stringsTable.markPageExpanded(entry.groupPageName);
      if (this.showAllStrings) {
        this.showAllStrings = false; // its reset builds the grid
      } else {
        this.reset();
      }
      this.applySelectionToGrid(entry.filterPage, entry.groupPageName);
    } else {
      this.applySelectedPageToForm();
      // The page scope is a grid-view concept: a scoped root would cut the string mappings
      // and the CSV export down to one page. Cleared here and re-applied on the way back.
      if (!!this.filteredPage) {
        this.filteredPage = null;
      }
      this.showAllStrings = true;
      this.rebuildInstances();
      this.activateSelectedStringEditor();
    }
  }
  // The pages of the form -> grid switch: the page the grid is scoped to when it was left on a page
  // (the selected string's page when one is known, else the page the panes showed), and the page
  // whose group holds the selection on "All Pages" (survey-level strings open the first group).
  private getGridEntryPages(): { filterPage: PageModel, groupPageName: string } {
    const info = this.findSelectedItemInfo();
    const pageName = !!info && !!info.pageName ? info.pageName : this.selectedPageName;
    const page = !!pageName && !!this.survey ? this.survey.getPageByName(pageName) : undefined;
    const pages = !!this.survey ? this.survey.pages : [];
    const firstPageName = pages.length > 0 ? pages[0].name : "";
    const groupPageName = !!info && !info.pageName ? firstPageName : (!!page ? page.name : firstPageName);
    return { filterPage: page, groupPageName: groupPageName };
  }
  // form -> grid: a grid left on "All Pages" comes back on "All Pages", with the group of the
  // selection (or of the page the panes showed) expanded and scrolled into the view; a grid left on
  // a page is scoped to that page. Then the grid cell of the last focused string (when its row is
  // present) gets the input focus.
  private applySelectionToGrid(page: PageModel, groupPageName: string): void {
    // The scope was cleared on entering the form view, so the root covers the whole survey here.
    if (!this.gridLeftOnAllPages && !!page && this.filteredPage !== page) {
      this.filteredPage = page; // the property's onSet rebuilds the grid
    } else if (!this.filteredPage && !!groupPageName) {
      this.stringsTable.scrollGroupIntoView(groupPageName);
    }
    // Re-resolved: the scoping above rebuilt the root tree and the strings survey.
    const scopedInfo = this.findSelectedItemInfo();
    if (!!scopedInfo)this.stringsTable.focusCell(scopedInfo.item.locString);
  }
  // grid -> form: the panes open on the page of the last focused string (or on the grid's
  // page scope). Called before the instances are rebuilt, while root is still the grid tree.
  private applySelectedPageToForm(): void {
    this.gridLeftOnAllPages = !this.filteredPage;
    const info = this.findSelectedItemInfo();
    let pageName = !!info ? info.pageName : "";
    if (!pageName && !!this.filteredPage) pageName = this.filteredPage.name;
    if (!!pageName && !!this.survey.getPageByName(pageName)) {
      this.selectedPageName = pageName;
    }
  }
  // Focuses the fresh target-pane editor of the selected string once it is rendered.
  private activateSelectedStringEditor(): void {
    const copyLocStr = this.copiesMap.getEditableCopy(this.selectedLocString);
    if (!copyLocStr) return;
    const connector = StringEditorConnector.get(<LocalizableString>copyLocStr);
    connector.setAutoFocus();
    connector.activateEditor();
  }
  // The selected string's translation item in the current root tree along with the name of
  // the survey page it belongs to ("" for survey-level strings).
  private findSelectedItemInfo(): { item: TranslationItem, pageName: string } {
    if (!this.selectedLocString || !this.root) return undefined;
    let res: { item: TranslationItem, pageName: string };
    const search = (group: TranslationGroup, pageName: string): boolean => {
      const obj = group.obj;
      if (!!obj && !!obj.isPage) pageName = obj.name;
      const items = group.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].isGroup) {
          if (search(<TranslationGroup>items[i], pageName)) return true;
        } else if ((<TranslationItem>items[i]).locString === this.selectedLocString) {
          res = { item: <TranslationItem>items[i], pageName: pageName };
          return true;
        }
      }
      return false;
    };
    search(this.root, "");
    return res;
  }
  // Remembers the string behind the focused grid cell for the selection sync with the form view.
  protected onSurveyStringsCreated(survey: SurveyModel): void {
    super.onSurveyStringsCreated(survey);
    survey.onFocusInQuestion.add((sender, options) => {
      const item = this.stringsTable.getCellItem(options.question);
      if (!!item)this.selectedLocString = item.locString;
    });
  }
  public rebuildInstances(): void {
    if (this.isDisposed) return;
    if (this.isSideBySideGrid) {
      // No survey copies to rebuild - re-create the grid over the current survey, dropping
      // a page filter that no longer belongs to it (survey replaced, page removed).
      if (!!this.filteredPage && this.survey.pages.indexOf(this.filteredPage) < 0) {
        this.filteredPage = null; // the property's onSet rebuilds the grid
        return;
      }
      this.reset();
      return;
    }
    this.syncing.run(() => {
      this.disposeInstances();
      if (!this.root) {
        this.reset();
      }
      // The indicator actions of the fresh copies read the per-element states at creation
      // time - compute them before the title actions are set up.
      this.updateElementTranslationStates();
      const json = this.survey.toJSON();
      this.sourceSurvey = this.panes.createInstance(json, "translation_source");
      // With no target language selected there is nothing to edit: the target pane is not
      // rendered, so its copy is not created either and the source pane is the whole surface.
      if (!!this.targetLocale) {
        this.targetSurvey = this.panes.createInstance(json, "translation_target");
        this.panes.setupSourceEmptySpaces(this.sourceSurvey, this.targetSurvey);
      }
      this.buildMappings();
      this.setupUntranslatedTexts();
      this.updateInstanceLocales();
      this.updateInstancePages();
      this.panes.setupLazyRowPairs(this.sourceSurvey, this.targetSurvey);
    });
  }
  // The real-survey element an element state key stands for. Resolved by name, so the entry
  // survives a change that replaced the object (an undo, a JSON reload).
  private getRealObjByStateKey(key: string): Base {
    return getTranslationElementByKey(this.survey, key);
  }
  // Called (through the plugin's onDesignerSurveyPropertyChanged hook) when the real survey changes:
  // the element strings dialog writes to it, and external code can too.
  public onCreatorSurveyPropertyChanged(obj: Base, propName: string): void {
    if (this.syncing.isActive || this.isDisposed) return;
    // The survey locale is read once, on activation, to preselect the target language - the tab
    // does not follow it afterwards, and the locale itself changes no string and no counter.
    if (obj === this.survey && propName === "locale") return;
    // The element strings dialog writes into the real survey string by string, so this runs per
    // edit there as well: a text change keeps the used-strings tree, a structural one rebuilds it.
    // Dropped here and not through resetTranslationCounters below, because the pane rebuild of a
    // structural change computes the indicator states of the fresh copies on its way (see
    // rebuildInstances).
    if (!this.getLocStrByName(obj, propName)) {
      this.progress.resetUsedStringsCache();
    }
    this.onCreatorSurveyPropertyChangedCore(obj, propName);
    // Any real-survey change can move the counters, and a structural one their denominator.
    this.updateTranslationCounters();
    this.updateElementTranslationStates();
    // The dialog is over the real survey, so a pane rebuild leaves it alone - but a change that
    // took its element away leaves it nothing to edit.
    this.closeElementStringsDialogIfElementGone();
    // The open dialog edits the same strings as the panes - a change made elsewhere (an inline
    // editor, undo/redo, the machine translation) shows up in its cells.
    if (!!this.elementStringsModel) {
      this.elementStringsModel.updateMatrixData();
    }
    // The "Untranslated strings" dialog follows a text change made elsewhere (an undo) in its cells;
    // its own edits are filtered out by its syncing scope. A structural change closes it: its rows
    // are the strings of the survey as it was, and a rebuild would give it a survey the shown
    // dialog does not render (the element dialog closes when its element goes, for the same reason).
    if (!!this.untranslatedStringsModel) {
      if (!this.getLocStrByName(obj, propName)) {
        this.hideUntranslatedStringsDialog();
      } else {
        this.untranslatedStringsModel.onCreatorSurveyPropertyChanged(obj, propName);
      }
    }
  }
  // The dialog edits one element of the real survey; a change that removed or replaced it (a
  // deletion, an undo, a JSON reload) closes it. Resolved by name, like the indicator states.
  private closeElementStringsDialogIfElementGone(): void {
    const model = this.elementStringsModel;
    if (!model) return;
    const key = getTranslationElementKey(model.element);
    if (!key || this.getRealObjByStateKey(key) !== model.element) {
      this.hideElementStringsDialog();
    }
  }
  private onCreatorSurveyPropertyChangedCore(obj: Base, propName: string): void {
    if (this.isSideBySideGrid) {
      // The base implementation refreshes the grid cells on a localizable string change and
      // rebuilds the grid on a structural one.
      super.onCreatorSurveyPropertyChanged(obj, propName);
      return;
    }
    // The source pane is mapped as well, and it is the only pane when no target is selected.
    if (!this.sourceSurvey) return;
    const realLocStr = this.getLocStrByName(obj, propName);
    if (!this.copiesMap.hasReal(realLocStr)) {
      // A string of the open dialog that the panes do not render (a matrix column choice, a
      // validator text): it is a text change like any other, not the structural change the
      // rebuild below is for.
      if (!!realLocStr && !!this.elementStringsModel && this.elementStringsModel.hasLocString(realLocStr)) return;
      // Not a mapped localizable string - a structural change (element added/removed, etc.).
      this.rebuildInstances();
      return;
    }
    this.syncing.run(() => this.copiesMap.mirrorIntoCopies(realLocStr));
    this.onPaneTextChanged();
  }
  // A text of a pane changed its length. The equalizer's observer sees a row that grows, but
  // not one whose text got shorter - the row is held at the pair's min-height and its box does
  // not change - so every text change asks for a recomputation explicitly.
  private onPaneTextChanged(): void {
    this.rowEqualizer.scheduleUpdate();
  }
  // The target copy's onPropertyValueChangedCallback: forwards inline edits to the real survey.
  public forwardTargetChange(name: string, sender: Base): void {
    if (this.syncing.isActive || this.isDisposed) return;
    // The title actions of the pane elements (the translation state indicators, the block's
    // caption buttons) report through the pane survey as well, and their own texts are never
    // mapped copies - forwarding them would read as a drifted mapping below and rebuild the
    // panes on every indicator refresh.
    if (sender instanceof Action) return;
    const copyLocStr = this.getLocStrByName(sender, name);
    if (!copyLocStr) return;
    const item = this.copiesMap.getItemByEditableCopy(copyLocStr);
    const locale = this.targetLocale || "";
    if (!item) {
      // An editable string the mapping does not know about - the trees drifted, self-heal.
      // The value typed into the copy cannot be forwarded reliably, so it is dropped with the rebuild.
      this.rebuildInstances();
      return;
    }
    const stored = copyLocStr.getLocaleText(locale) || "";
    const processed = this.getProcessedTranslationItemText(locale, item.locString, stored, item.context) || "";
    const current = item.locString.getLocaleText(locale) || "";
    if (processed === current) return;
    this.syncing.run(() => {
      this.performItemLocTextAction(item, locale, processed);
      if (processed !== stored) {
        // The options hook rewrote the text - reflect the processed value back into the copies.
        this.copiesMap.mirrorIntoCopies(item.locString);
      }
      // The open dialog edits the same strings as the panes, and its usual refresh funnel
      // (onCreatorSurveyPropertyChanged) is closed here - it bails on the syncing scope this
      // method holds. So an inline editor edit of a string the dialog lists is pushed into its
      // cells from here; an edit belonging to another element leaves the dialog alone.
      if (!!this.elementStringsModel && this.elementStringsModel.hasLocString(item.locString)) {
        this.elementStringsModel.updateMatrixData();
      }
    });
    this.onPaneTextChanged();
  }
  // The "Untranslated strings" dialog (Translate manually): the used strings of the whole survey that
  // have no text in the target language when it opens, in the grid view's table (see
  // TranslationUntranslatedStrings). It replaces the multiple-languages machine-translation dialog in
  // this mode. Its edits are written at once, so it has a single closing button and no cancel.
  // Every edit has already reached the panes and the counts when it closes; the title actions are
  // refreshed once more, as when an element strings dialog closes.
  private untranslatedStringsDialog = new TranslationDialogHost<TranslationUntranslatedStrings>(
    "svc-property-editor st-translation-dialog st-untranslated-strings-dialog svc-creator-popup",
    () => this.updateElementTranslationStates());
  public get untranslatedStringsModel(): TranslationUntranslatedStrings {
    return this.untranslatedStringsDialog.model;
  }
  public createUntranslatedStringsModel(): TranslationUntranslatedStrings {
    const model = this.createChildTranslation(() =>
      new TranslationUntranslatedStrings(this.survey, this.options, this.sourceLocale || "", this.targetLocale || ""));
    model.reset();
    return model;
  }
  public showUntranslatedStringsDialog(): void {
    if (this.isDisposed || !this.canTranslateManually) return;
    this.hideUntranslatedStringsDialog();
    const model = this.createUntranslatedStringsModel();
    this.untranslatedStringsDialog.show(model, m => m.stringsSurvey, editorLocalization.getString("ed.translationDialogTitle"), this.options);
  }
  public hideUntranslatedStringsDialog(): void {
    this.untranslatedStringsDialog.hide();
  }
  // The vertical arrangement gives each pane its own scrollbar and keeps them in sync by
  // mirroring scrollTop. The UI components pass their pane elements here in every arrangement;
  // passing null/undefined (on unmount) detaches the listener. In the horizontal arrangement
  // the panes share one scroll container (see translation.scss) and do not scroll on their
  // own, so no listener is attached there.
  public setSourceScrollElement(element: HTMLElement): void {
    this.panes.setScrollElement(0, element);
  }
  public setTargetScrollElement(element: HTMLElement): void {
    this.panes.setScrollElement(1, element);
  }
  public get isScrollMirrorEnabled(): boolean {
    return this.orientation === "vertical";
  }
  public dispose(): void {
    // Detaches the scroll listeners of the panes.
    this.panes.dispose();
    this.rowEqualizer.dispose();
    this.hideElementStringsDialog();
    this.hideUntranslatedStringsDialog();
    this.disposeInstances();
    this.selectedLocString = undefined;
    this.progress.dispose();
    super.dispose();
  }
  public get maxVisibleChoices(): number {
    const creator = getTranslationCreatorOptions(this.options);
    return !!creator ? creator.maxVisibleChoices : 10;
  }
  public isChoicesCollapsed(questionName: string): boolean {
    // Collapsed by default, as in the designer.
    return this.choicesCollapsedState[questionName] !== false;
  }
  public setChoicesCollapsed(questionName: string, value: boolean): void {
    this.choicesCollapsedState[questionName] = value;
    this.onChoicesCollapsedChanged.fire(this, { questionName: questionName, collapsed: value });
    // A collapsed list is a shorter row (see onPaneTextChanged).
    this.rowEqualizer.scheduleUpdate();
  }
  // The last step of the pane creation (see SideBySidePanes.createInstance), after the row equalizer
  // is wired to the pane.
  private setupSourceSurvey(survey: SurveyModel): void {
    // No renderer at all: suppresses the built-in design-mode string editor, the source pane is read-only.
    survey.getRendererForString = (): string => undefined;
    // The target pane and the page dropdown follow a source page change through the
    // selectedPageName observer.
    survey.onCurrentPageChanged.add((sender: SurveyModel): void => {
      if (this.isDisposed || !sender.currentPage) return;
      this.selectedPageName = sender.currentPage.name;
    });
  }
  private setupTargetSurvey(survey: SurveyModel): void {
    const creator = getTranslationCreatorOptions(this.options);
    if (!!creator) {
      survey.getRendererForString = (element: Base, name: string, item?: ItemValue): string => {
        return creator.isStringInplacelyEditable(element, name, item) ? editableStringRendererName : undefined;
      };
      survey.getRendererContextForString = (element: Base, locStr: LocalizableString, item?: ItemValue): any => {
        if (creator.isStringInplacelyEditable(element, locStr.name, item)) {
          return { creator: creator, element: element, locStr: locStr };
        }
        return <any>locStr;
      };
      // Remembers the string behind the focused inline editor for the selection sync with the grid view.
      creator.onStringEditorFocusedCallback = (locStr: LocalizableString): void => {
        if (this.isDisposed) return;
        const item = this.copiesMap.getItemByEditableCopy(locStr);
        if (!!item)this.selectedLocString = item.locString;
      };
    }
    survey.onPropertyValueChangedCallback = (name: string, oldValue: any, newValue: any, sender: Base): void => {
      this.forwardTargetChange(name, sender);
    };
    // Read by the string editor of a translation surface: it renders an untranslated string muted.
    setTranslationSurface(survey, { isUntranslatedString: (locStr: ILocalizableString): boolean => this.isTargetStringUntranslated(locStr) });
    survey.onGetQuestionTitleActions.add((_, options) => {
      if (isContentElement(options.question)) return;
      options.actions.push(this.createTranslateAction("svc-translate-question",
        () => this.showQuestionStringsDialog(options.question), options.question));
    });
    survey.onGetPageTitleActions.add((_, options) => {
      options.actions.push(this.createTranslateAction("svc-translate-page",
        () => this.showPageStringsDialog(options.page), options.page));
    });
    survey.onGetPanelTitleActions.add((_, options) => {
      if (isContentElement(options.panel)) return;
      if (!panelHasTranslatableStrings(options.panel)) return;
      options.actions.push(this.createTranslateAction("svc-translate-panel",
        () => this.showPanelStringsDialog(options.panel), options.panel));
    });
    this.addSurveyTitleTranslateAction(survey);
  }
  // The translate action doubles as the element's translation state indicator: it opens the
  // element's strings dialog, and its title shows how many strings are left to translate
  // (see applyElementStateToAction).
  // Its texts are assigned imperatively from editorLocalization, which is what keeps them in the
  // creator UI locale: the target pane runs in the target locale, so a locTitleName/locTooltipName
  // added here would be resolved in the language being translated into
  // (see applyCreatorUiLocaleToAction).
  private createTranslateAction(id: string, doAction: () => void, paneElement: Base): Action {
    const action = new Action({
      id: id,
      iconName: translateActionIconName,
      iconSize: "auto",
      showTitle: false,
      // The progress is the point of the button, and a title row has little room for actions -
      // a narrow element (a question that shares its row, a pane resized down) makes its title
      // bar shrink its actions, and a shrunk action renders as its icon alone (see
      // Action.hasTitle). The row wraps its text instead.
      disableShrink: true,
      // For the same reason it never goes into the title bar's "more" menu: its width changes with
      // the state, and a title bar measures its actions once.
      disableHide: true,
      appearance: Object.assign({}, translateActionAppearance),
      action: doAction
    });
    const key = getTranslationElementKey(paneElement);
    if (!!key) {
      this.elementStateActions[key] = action;
      this.applyElementStateToAction(action, key);
    }
    return action;
  }
  // The translate action of the survey title (see setSurveyTitleToolbar).
  private surveyTitleToolbar: AdaptiveActionContainer;
  private addSurveyTitleTranslateAction(survey: SurveyModel): void {
    const toolbar = new AdaptiveActionContainer();
    const actionBarCss = survey.getCss().actionBar;
    if (!!actionBarCss) toolbar.cssClasses = actionBarCss;
    toolbar.setActionsAppearance(Object.assign({}, translateActionAppearance));
    toolbar.locOwner = survey;
    toolbar.containerCss = "sv-action-title-bar";
    toolbar.setItems([this.createTranslateAction("svc-translate-survey",
      () => this.showSurveyStringsDialog(), survey)]);
    toolbar.flushUpdates();
    this.surveyTitleToolbar = toolbar;
    setSurveyTitleToolbar(survey, toolbar);
  }
  // The translate title action of a target-pane element opens a dialog with a strings matrix
  // built over the real survey's element, so the edits go through the regular translation item
  // path (and mirror into the panes). It covers the strings that cannot be edited inline - the
  // choices of matrix dropdown columns (whose cells render over copies of the column data),
  // survey-level strings, page/panel strings of other locales etc.
  public createElementStringsModel(realObj: Base): TranslationElementStrings {
    const model = this.createChildTranslation(() => new TranslationElementStrings(this.survey, realObj, this.options));
    model.useSourceTargetColumns = true;
    model.sourceLocale = this.sourceLocale;
    model.targetLocale = this.targetLocale;
    // The dialog opens in the mode the user chose the last time (its Used / All Strings switch);
    // "used strings only" - the strings that have something to translate - is the default.
    model.showAllElementStrings = this.showAllElementStrings;
    model.reset();
    // An element without stored strings (e.g. a page with an empty title) would show an empty
    // table - fall back to all strings so the dialog is never a dead end. The fallback is not
    // the user's choice: it is not stored, and Used Strings is disabled, since choosing it would
    // bring the empty table back.
    if (model.isEmpty) {
      model.forceShowAllElementStrings();
    }
    model.onShowAllStringsChanged = (value: boolean): void => {
      this.showAllElementStrings = value;
      if (!!this.onShowAllElementStringsChanged)this.onShowAllElementStringsChanged(value);
    };
    return model;
  }
  // The all/used strings mode of the element dialogs: chosen by a dialog's Used / All Strings switch
  // and kept for the next element. A plain field, not a survey property - nothing renders it, it
  // only seeds the next dialog. The plugin follows the callback to carry it
  // over a tab switch, which the tab model itself does not survive.
  public showAllElementStrings: boolean = false;
  public onShowAllElementStringsChanged: (value: boolean) => void;
  public showQuestionStringsDialog(paneQuestion: Question): void {
    this.showElementStringsDialog(!!this.survey ? this.survey.getQuestionByName(paneQuestion.name) : undefined);
  }
  public showPageStringsDialog(panePage: PageModel): void {
    this.showElementStringsDialog(!!this.survey ? this.survey.getPageByName(panePage.name) : undefined);
  }
  public showPanelStringsDialog(panePanel: PanelModel): void {
    this.showElementStringsDialog(!!this.survey ? this.survey.getPanelByName(panePanel.name) : undefined);
  }
  public showSurveyStringsDialog(): void {
    this.showElementStringsDialog(this.survey);
  }
  // The element strings dialog. When it closes, the user has usually just translated something - the
  // freed button shows the new count.
  private elementStringsDialog = new TranslationDialogHost<TranslationElementStrings>(
    "svc-property-editor st-translation-dialog st-element-strings-dialog svc-creator-popup",
    () => this.updateElementTranslationStates());
  // The strings model of the element whose dialog is open, or undefined while no dialog is shown.
  public get elementStringsModel(): TranslationElementStrings {
    return this.elementStringsDialog.model;
  }
  // The survey the dialog renders: the switch and the strings table (see TranslationElementStrings).
  public get elementStringsSurvey(): SurveyModel {
    return !!this.elementStringsModel ? this.elementStringsModel.dialogSurvey : undefined;
  }
  // Only one element's strings are open at a time: the dialog is modal, and opening one while
  // another one is up replaces it. The host closes that one itself, after it has seen where the
  // focus is (a dialog opened from inside another one gives the focus back to the first opener).
  public showElementStringsDialog(realObj: Base): void {
    if (!realObj || this.isDisposed || this.isSideBySideGrid || !this.targetSurvey) return;
    if (!getTranslationElementKey(realObj)) return;
    const model = this.createElementStringsModel(realObj);
    // The title is the element title, as plain text (see TranslationElementStrings.elementTitleText).
    this.elementStringsDialog.show(model, m => m.buildDialogSurvey(), model.elementTitleText, this.options);
    // Without a dialog (a headless environment) there is nothing to focus.
    if (!this.elementStringsDialog.popup) return;
    // The first string the element's translate action counts as untranslated: the used strings, as
    // in its count - in the All Strings mode the first empty row can be a string with nothing to
    // translate from.
    this.focusElementStringsItem(model.getFirstUntranslatedLocString(locStr => this.progress.isUsedLocString(locStr)));
  }
  public hideElementStringsDialog(): void {
    this.elementStringsDialog.hide();
  }
  private disposeInstances(): void {
    const creator = getTranslationCreatorOptions(this.options);
    if (!!creator)creator.onStringEditorFocusedCallback = undefined;
    // The rendered rows of the disposed copies leave the DOM - no pairs, natural heights.
    this.panes.clearLazyRowPairs();
    this.rowEqualizer.clear();
    if (!!this.surveyTitleToolbar) {
      this.surveyTitleToolbar.dispose();
      this.surveyTitleToolbar = undefined;
    }
    [this.sourceSurvey, this.targetSurvey].forEach(survey => {
      if (!survey) return;
      survey.getRendererForString = undefined;
      survey.getRendererContextForString = undefined;
      survey.onPropertyValueChangedCallback = undefined;
      removeTranslationSurface(survey);
      survey.dispose();
    });
    this.sourceSurvey = undefined;
    this.targetSurvey = undefined;
    this.panes.clearSourceEmptySpaces();
    this.copiesMap.clear();
    this.choicesCollapsedState = {};
    this.elementStateActions = {};
  }
  private updateInstanceLocales(): void {
    // Changing the locale fires strChanged on every localizable string of the copy;
    // the scope keeps that cascade out of forwardTargetChange.
    this.syncing.run(() => {
      if (!!this.sourceSurvey)this.sourceSurvey.locale = this.sourceLocale || "";
      if (!!this.targetSurvey)this.targetSurvey.locale = this.targetLocale || "";
      // A target locale change does not touch the source instance's strings, but it can change
      // whether an empty source header string keeps its row height (see SideBySidePanes.setupSourceEmptySpaces).
      this.panes.refreshSourceEmptySpaces();
    });
    // The texts of the target pane changed their length - the pairs are re-measured.
    this.rowEqualizer.scheduleUpdate();
  }
  private updateInstancePages(): void {
    const name = this.selectedPageName;
    if (!name) return;
    [this.sourceSurvey, this.targetSurvey].forEach(survey => {
      if (!survey) return;
      const page = survey.getPageByName(name);
      if (!!page) survey.currentPage = page;
    });
  }
  // A target-pane string with no text of its own in the target language shows the text being
  // translated, muted (see isTargetStringUntranslated). survey-core falls back to the default
  // language, which is the source only while the source is the default language - for any other
  // source the text is taken from the source language here. A string without a source text
  // keeps survey-core's fallback. The string's own text callback (a question title shows the
  // name when it has no text, a choice its value) runs on the result, as before.
  private setupUntranslatedTexts(): void {
    if (!this.targetSurvey) return;
    this.getEditableLocStrCopies().forEach(locStr => {
      const prevCallback = locStr.onGetTextCallback;
      const wasPure = !prevCallback || !!locStr.isTextCallbackPure;
      locStr.onGetTextCallback = (text: string, nonProcessedText?: string): string => {
        const sourceText = this.getUntranslatedSourceText(locStr);
        if (!!sourceText) {
          text = sourceText;
          nonProcessedText = sourceText;
        }
        return !!prevCallback ? prevCallback(text, nonProcessedText) : text;
      };
      // The callback reads the locales of this model, never a survey value.
      locStr.isTextCallbackPure = wasPure;
    });
  }
  // The rules are shared with the grid view (TranslationItem.getUntranslatedText). A default-language
  // source needs no substitution: survey-core already shows its text. The copy's own target text
  // is checked too, since that is what the pane renders.
  private getUntranslatedSourceText(locStr: LocalizableString): string {
    const source = this.sourceLocale || "";
    const target = this.targetLocale || "";
    if (!target || isDefaultLocale(source) || !!locStr.getLocaleText(target)) return "";
    const item = this.copiesMap.getItemByEditableCopy(locStr);
    return !!item ? item.getUntranslatedText(target, source) : "";
  }
  // A string of the target pane that has no text of its own in the target language: the pane
  // shows the source text in its place, and the string editor renders it muted
  // (svc-string-editor--untranslated) until a translation is typed in. These are the used
  // strings - the ones the element's translate action counts, so a muted text and the action's
  // state agree (rating values, for example, are not counted) - and every string that shows a
  // source text in place of its own: the used-strings tree is kept over text edits, so a string
  // that got its first text a moment ago is not in it yet, and its shown text must not pass for
  // a translation (the string editor does not store it on blur).
  public isTargetStringUntranslated(locStr: ILocalizableString): boolean {
    const target = this.targetLocale || "";
    if (!target || !this.targetSurvey) return false;
    const item = this.copiesMap.getItemByEditableCopy(locStr);
    if (!item || !!locStr.getLocaleText(target)) return false;
    return this.progress.isUsedLocString(item.locString) || !!this.getUntranslatedSourceText(<LocalizableString>locStr);
  }
  // The mapped strings of the target pane that render a text (an ILocalizableString can also be
  // a LocalizableStrings, a list of texts such as a question's dataList).
  private getEditableLocStrCopies(): Array<LocalizableString> {
    return <Array<LocalizableString>>this.copiesMap.getEditableCopies().filter(copy => copy instanceof LocalizableString);
  }
  // A source language change re-renders the untranslated target strings, which show its texts.
  private refreshUntranslatedTexts(): void {
    if (!this.targetSurvey) return;
    this.syncing.run(() => this.getEditableLocStrCopies().forEach(locStr => locStr.strChanged()));
    this.rowEqualizer.scheduleUpdate();
  }
  // Without a target pane no copy is editable - the mapping is built with the source copy alone,
  // so the real survey's changes still mirror into it.
  private buildMappings(): void {
    this.copiesMap.build(this.root, this.targetSurvey || null, this.sourceSurvey);
  }
}
