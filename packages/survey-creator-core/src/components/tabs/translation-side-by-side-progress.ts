import { Base, ILocalizableString } from "survey-core";
import { getTranslationElementKey } from "./translation-tree-walk";
import { formatTranslationLocaleProgress } from "./translation-table";
import type { TranslationGroup, TranslationItem } from "./translation-base";

// What the counts read off the side-by-side model: the tree they count over and the test of a
// translated string (TranslationSideBySide.isItemTranslated, which is public).
export interface ISideBySideProgressOwner {
  createUsedStringsRoot(): TranslationGroup;
  isItemTranslated(item: TranslationItem, locale: string): boolean;
}

// The counts of the side-by-side mode (see TranslationSideBySide): the cached used-strings tree, the
// progress of a language over it, the per-language counters of the target dropdown and the
// per-element counts of the form view's translate actions. Owned by the model and disposed with it;
// the model keeps the UI these counts drive.
export class SideBySideProgress {
  constructor(private owner: ISideBySideProgressOwner) { }
  // The whole-survey used-strings tree: the progress denominator of the language counts and the
  // source of the element indicator states. Never scoped by the grid view's page filter and
  // independent of the view's strings filter.
  //
  // Building it instantiates a TranslationGroup per object and a TranslationItem per string of
  // the survey, so it is kept between edits - every text edit refreshes both the counts and the
  // indicators, and rebuilding it twice per keystroke is what a large survey feels. It is dropped
  // by every full counts refresh (TranslationSideBySide.resetTranslationCounters, so also by a reset)
  // and by a structural change of the survey (see TranslationSideBySide.onCreatorSurveyPropertyChanged). A text edit keeps it:
  // a string that has no text in any language yet is not in the tree, so its first translation
  // moves no counter until the next full refresh.
  private usedStringsRootValue: TranslationGroup;
  private usedStringsItemsValue: Array<TranslationItem>;
  private usedLocStringsValue: Set<ILocalizableString>;
  public resetUsedStringsCache(): void {
    this.usedStringsRootValue = undefined;
    this.usedStringsItemsValue = undefined;
    this.usedLocStringsValue = undefined;
  }
  public getUsedStringsRoot(): TranslationGroup {
    if (!this.usedStringsRootValue) {
      this.usedStringsRootValue = this.owner.createUsedStringsRoot();
    }
    return this.usedStringsRootValue;
  }
  public getUsedStringsItems(): Array<TranslationItem> {
    if (!this.usedStringsItemsValue) {
      this.usedStringsItemsValue = this.getUsedStringsRoot().allLocItems;
    }
    return this.usedStringsItemsValue;
  }
  // Whether a real-survey string is one of the used strings - one the counts are measured over.
  public isUsedLocString(locStr: ILocalizableString): boolean {
    if (!this.usedLocStringsValue) {
      const res = new Set<ILocalizableString>();
      this.getUsedStringsItems().forEach(item => res.add(item.locString));
      this.usedLocStringsValue = res;
    }
    return this.usedLocStringsValue.has(locStr);
  }
  public getTranslationProgress(locale: string, items?: Array<TranslationItem>): { translated: number, total: number } {
    const usedItems = items || this.getUsedStringsItems();
    let translated = 0;
    usedItems.forEach(item => {
      if (this.owner.isItemTranslated(item, locale)) translated++;
    });
    return { translated: translated, total: usedItems.length };
  }
  // The "14 / 56" of a language in the target dropdown. Nothing translated yet - no numbers at all,
  // "0 / 56" is noise on a language the user has not started.
  public getLocaleProgressText(locale: string, items?: Array<TranslationItem>): string {
    const progress = this.getTranslationProgress(locale, items);
    return progress.translated > 0 ? formatTranslationLocaleProgress(progress.translated, progress.total) : undefined;
  }
  // The per-element counts of the form view's indicators (see TranslationSideBySide.getElementTranslationState),
  // keyed by the element type and name, so a pane copy and its real-survey element resolve to the
  // same entry.
  private elementCounts: { [key: string]: { translated: number, total: number } } = {};
  public getElementCounts(element: Base): { translated: number, total: number } {
    const key = getTranslationElementKey(element);
    return !!key ? this.elementCounts[key] : undefined;
  }
  public getElementCountsByKey(key: string): { translated: number, total: number } {
    return this.elementCounts[key];
  }
  public clearElementCounts(): void {
    this.elementCounts = {};
  }
  public updateElementCounts(locale: string): void {
    this.elementCounts = this.computeElementCounts(locale);
  }
  // Every used string counts - exactly the ones the element's strings block lists and the ones
  // the survey progress is measured against. A string without a stored text of its own is one
  // of them when it has a text to translate from anyway: a choice with no text is displayed
  // (and translated) by its value, a question with no title by its name; the used-strings tree
  // keeps those and drops the rest (see TranslationGroup.createTranslationItem and
  // createItemValuesLocale). Counting less here would leave the progress text counting strings in
  // elements whose button says there is nothing to translate.
  // An element's state covers exactly the strings its block edits: its own strings plus the
  // non-element groups below it (matrix column choices, validators, ...). Nested pages, panels
  // and questions carry indicators of their own, so their counts do not roll up into the parent.
  private computeElementCounts(locale: string): { [key: string]: { translated: number, total: number } } {
    const states: { [key: string]: { translated: number, total: number } } = {};
    const calc = (group: TranslationGroup): { translated: number, total: number } => {
      const counts = this.getTranslationProgress(locale, group.locItems);
      group.groups.forEach(child => {
        const childCounts = calc(child);
        if (!getTranslationElementKey(child.obj)) {
          counts.translated += childCounts.translated;
          counts.total += childCounts.total;
        }
      });
      const key = getTranslationElementKey(group.obj);
      if (!!key) {
        states[key] = counts;
      }
      return counts;
    };
    calc(this.getUsedStringsRoot());
    return states;
  }
  public dispose(): void {
    this.resetUsedStringsCache();
  }
}
