import {
  ILocalizableString, LocalizableString, PanelModel, PanelModelBase, Question, QuestionRowModel, SurveyModel
} from "survey-core";
import { isContentElement } from "../../utils/creator-utils";
import { ITranslationDropdownOwner, translationDropdownComponentName } from "./translation-dropdown";
import { getTranslationElementKey } from "./translation-tree-walk";
import { TranslationRowEqualizer, equalizerSourceSide, equalizerTargetSide } from "./translation-row-equalizer";
import { setTranslationSurface } from "./translation-surface";

// A non-breaking space: rendered instead of an empty header string of the source pane to keep
// the row one text line high (see setupSourceEmptySpaces).
const emptySpaceText = "\u00A0";

// The key of the isNeedRender subscriptions that pair the lazily rendered rows of the two
// panes (see SideBySidePanes.setupLazyRowPairs).
const lazyRowPairKey = "svc-translation-lazy-rows";

// A panel whose title row the panes force (see setupTitlePlaceholders) and whose target copy gets a
// translate action.
export function panelHasTranslatableStrings(panel: PanelModel): boolean {
  return !panel.locTitle.isEmpty || !panel.locDescription.isEmpty;
}

// What the panes read off the side-by-side model (see TranslationSideBySide).
export interface ISideBySidePanesOwner {
  // The model's createSurvey: the pane survey is created for the model (onSurveyInstanceCreated gets
  // it) with an id space of its own, then onCreated sets it up.
  createSurvey(reason: string, onCreated: (survey: SurveyModel) => void): SurveyModel;
  // The flattened dropdown/tagbox choice lists of both panes render through it.
  readonly dropdownOwner: ITranslationDropdownOwner;
  readonly rowEqualizer: TranslationRowEqualizer;
  isScrollMirrorEnabled(): boolean;
  // The model's own set-up of the source and the target pane, the last step of their creation.
  setupSourceSurvey(survey: SurveyModel): void;
  setupTargetSurvey(survey: SurveyModel): void;
}

// The two survey copies of the form view: how they are built (design mode, the runner css classes,
// the header, the placeholders and blank spaces that keep their rows aligned), the row-equalizer
// wiring of their rendered rows, the pairing of their lazily rendered rows and the scroll mirroring of
// the vertical arrangement. Owned by TranslationSideBySide, which keeps the copies themselves
// (sourceSurvey / targetSurvey) and disposes this with it.
export class SideBySidePanes {
  constructor(private owner: ISideBySidePanesOwner) { }
  // Dropdown/tagbox choices live in a popup that never opens in design mode, so the panes
  // flatten them into a rendered list; matrix cells and other template content are excluded -
  // their strings are copies that must not be edited (see TranslationSideBySide.showQuestionStringsDialog).
  private isFlattenedChoicesQuestion(element: any): boolean {
    return element instanceof Question && !isContentElement(element) &&
      (element.isDescendantOf("dropdown") || element.isDescendantOf("tagbox"));
  }
  public createInstance(json: any, reason: string): SurveyModel {
    // Loaded the way the designer survey is (creator.initSurveyWithJSON): in design mode from the
    // start. A survey switched to design mode after the load first-renders every page (survey-core's
    // setDesignMode notifies the nested questions), and its load runs the expressions.
    return this.owner.createSurvey(reason, (survey: SurveyModel): void => {
      survey.setDesignMode(true);
      survey.lazyRenderEnabled = true;
      // A select question in design mode adds the designer's placeholder choices (a new choice,
      // None, Refuse, Don't know, Other) that the panes do not translate: only the choices the JSON
      // shows are listed.
      survey.onQuestionCreated.add((_, options) => {
        const question = <any>options.question;
        if (typeof question.setCanShowOptionItemCallback === "function") {
          question.setCanShowOptionItemCallback((): boolean => false);
        }
      });
      survey.setJsonObject(json);
      // The panes are page-driven by the page dropdown; the runtime navigation UI
      // (navigation bar, progress bar, TOC) is not shown.
      survey.showNavigationButtons = false;
      survey.showProgressBar = false;
      survey.showTOC = false;
      // The advanced header is a visual cover whose cells shrink-wrap the title, leaving
      // no room for the survey translate action next to it. The panes always render the
      // basic header - the cover design is not what is being translated.
      survey.headerView = "basic";
      // The survey header (title, description, logo) is survey-level content, not page
      // content - the panes show it above the first page only instead of on every page.
      this.showSurveyHeaderOnFirstPageOnly(survey);
      // Marks the pane for the string editor: choice edits always go into the locale text,
      // never into the choice value (creator.inplaceEditChoiceValues does not apply here).
      setTranslationSurface(survey, {});
      this.setupTitlePlaceholders(survey);
      // Both panes flatten dropdown/tagbox choices - identical layout keeps the rows of the
      // two panes aligned; the source pane stays read-only through its string renderer.
      survey.onElementWrapperComponentName.add((_, opt) => {
        if (opt.wrapperName === "content-component" && this.isFlattenedChoicesQuestion(opt.element)) {
          opt.componentName = translationDropdownComponentName;
        }
      });
      // The content wrapper's data comes through the "component" request in every framework
      // (see ReactSurveyElementsWrapper.wrapQuestionContent and its Vue/Angular equivalents).
      survey.onElementWrapperComponentData.add((_, opt) => {
        if (opt.wrapperName === "component" && this.isFlattenedChoicesQuestion(opt.element)) {
          opt.data = { translation: this.owner.dropdownOwner };
        }
      });
      this.restoreRunnerElementStyles(survey);
      // Runs before onSurveyInstanceCreated, so its handlers can override what the panes set up
      // (getRendererForString and the like), as they can for the designer survey.
      if (reason === "translation_source") {
        this.setupRowEqualization(survey, equalizerSourceSide);
        this.owner.setupSourceSurvey(survey);
      }
      if (reason === "translation_target") {
        this.setupRowEqualization(survey, equalizerTargetSide);
        this.owner.setupTargetSurvey(survey);
      }
    });
  }
  // The panes are design-mode surveys, so the header parts render whenever the corresponding
  // survey property is visible (see renderedHasTitle/renderedHasDescription/renderedHasLogo).
  // Route those checks through a page-driven flag; it is read via getPropertyValue, so the
  // UI bindings of every framework re-evaluate the header when the flag changes.
  // survey-core workaround: a design-mode survey has no option to hide its header parts, so the
  // instance's isPropertyVisible is overridden.
  private showSurveyHeaderOnFirstPageOnly(survey: SurveyModel): void {
    const headerProperties = ["title", "description", "logo"];
    const basePropertyVisible = survey.isPropertyVisible.bind(survey);
    survey.isPropertyVisible = (propName: string): boolean => {
      if (headerProperties.indexOf(propName) >= 0 && !survey.getPropertyValue("showSurveyHeader")) return false;
      // The logo is an image, not an inline-editable string (its per-locale URL is edited
      // through the survey strings dialog), and in design mode an empty logo would even
      // render as a src-less placeholder image. The panes never show it: this keeps the
      // full title row for the title text and its translate action, which sits at the
      // pane's right edge as in the page/question title rows.
      if (propName === "logo") return false;
      return basePropertyVisible(propName);
    };
    const updateFlag = (): void => {
      survey.setPropertyValue("showSurveyHeader", survey.pages.indexOf(survey.currentPage) <= 0);
    };
    updateFlag();
    survey.onCurrentPageChanged.add(updateFlag);
  }
  // Empty titles must still host the translate actions. The survey and page title rows always
  // render in design mode, so they only get a placeholder text (shown by the target pane's
  // string editor). A panel renders its title row only when the title has a text: a panel with
  // translatable strings (a title in another locale or a description) gets the row forced in
  // both panes to keep them aligned; a panel without any strings is left alone - no row,
  // no placeholder and no translate action.
  private setupTitlePlaceholders(survey: SurveyModel): void {
    (<any>survey.locTitle).placeholder = "pe.surveyTitlePlaceholder";
    survey.pages.forEach(page => {
      (<any>page.locTitle).placeholder = "pe.pageTitlePlaceholder";
    });
    survey.getAllPanels().forEach(panelObj => {
      const panel = <PanelModel>panelObj;
      if (!panelHasTranslatableStrings(panel)) return;
      (<any>panel.locTitle).placeholder = "pe.panelTitlePlaceholder";
      if (!panel.hasTitle) {
        panel.setPropertyValue("hasTextInTitle", true);
      }
    });
  }
  // The target pane keeps a visible header row even for an empty string: an empty title shows
  // the placeholder in its string editor, a description shows the target-locale text when one
  // is stored. The source pane renders plain strings, so the same rows would collapse to zero
  // height and pull the panes out of vertical alignment - an empty source header string renders
  // a blank space instead while its target counterpart has content. Covers the survey, the
  // pages and the panels whose title row is forced (see setupTitlePlaceholders).
  private sourceEmptySpaceStrings: Array<LocalizableString> = [];
  public setupSourceEmptySpaces(sourceSurvey: SurveyModel, targetSurvey: SurveyModel): void {
    this.sourceEmptySpaceStrings = [];
    // Nothing to align to when the target pane is not rendered (no target language).
    if (!sourceSurvey || !targetSurvey) return;
    const addEmptySpace = (source: ILocalizableString, target: ILocalizableString): void => {
      const locStr = <LocalizableString>source;
      locStr.onGetTextCallback = (text: string): string => {
        if (!!text) return text;
        const targetHasContent = !!(<any>target).placeholder || !!(<LocalizableString>target).pureText;
        return targetHasContent ? emptySpaceText : "";
      };
      this.sourceEmptySpaceStrings.push(locStr);
    };
    addEmptySpace(sourceSurvey.locTitle, targetSurvey.locTitle);
    addEmptySpace(sourceSurvey.locDescription, targetSurvey.locDescription);
    sourceSurvey.pages.forEach(page => {
      const targetPage = targetSurvey.getPageByName(page.name);
      if (!targetPage) return;
      addEmptySpace(page.locTitle, targetPage.locTitle);
      addEmptySpace(page.locDescription, targetPage.locDescription);
    });
    sourceSurvey.getAllPanels().forEach(panelObj => {
      const panel = <PanelModel>panelObj;
      // Only panels with a title row: a panel without translatable strings renders no row in
      // either pane, and a blank space would force one (hasTitle checks the rendered text).
      if (!(<any>panel.locTitle).placeholder) return;
      const targetPanel = <PanelModel>targetSurvey.getPanelByName(panel.name);
      if (!targetPanel) return;
      addEmptySpace(panel.locTitle, targetPanel.locTitle);
      addEmptySpace(panel.locDescription, targetPanel.locDescription);
    });
  }
  // A target locale change does not touch the source instance's strings, but it can change
  // whether an empty source header string keeps its row height.
  public refreshSourceEmptySpaces(): void {
    this.sourceEmptySpaceStrings.forEach(locStr => locStr.strChanged());
  }
  public clearSourceEmptySpaces(): void {
    this.sourceEmptySpaceStrings = [];
  }
  // Design-mode surveys get neither the "with frame" nor the "nested" css classes: the designer
  // draws its own question boxes over frameless elements, and the default theme keeps all
  // element spacing on these classes. The panes render without the designer surface, so the
  // runtime classes are restored here - otherwise elements would be flat, without paddings.
  private restoreRunnerElementStyles(survey: SurveyModel): void {
    const appendRunnerClass = (element: any, cssClasses: any, rootName: string): void => {
      const parent = element.parent;
      const hasFrame = !!parent && (parent.isPage || parent.showPanelAsPage);
      const runnerClass = hasFrame ? cssClasses.withFrame : cssClasses.nested;
      if (!!runnerClass && !!cssClasses[rootName]) {
        cssClasses[rootName] += " " + runnerClass;
      }
    };
    survey.onUpdateQuestionCssClasses.add((sender, options) => {
      appendRunnerClass(options.question, options.cssClasses, "mainRoot");
    });
    survey.onUpdatePanelCssClasses.add((sender, options) => {
      // The panel event passes the full classes structure, the panel's own classes are inside.
      appendRunnerClass(options.panel, options.cssClasses.panel, "container");
    });
  }
  // The rows of the two panes are equalized pair by pair: a question root, and the title and
  // description rows of the survey header, of a page and of a panel. Containers (pages, panels,
  // the rows of the flow layout) are never equalized - padding a panel and its children would
  // double-pad; leaf rows only, the parent heights follow. The nodes come from the surveys' own
  // render hooks and are paired by the element name / row name, which are the same in both
  // copies - and a row rendered on one side only (a panel without a title row) has no pair.
  private setupRowEqualization(survey: SurveyModel, side: number): void {
    const isTarget = side === equalizerTargetSide;
    survey.onAfterRenderQuestion.add((_, options) => {
      if (isContentElement(options.question)) return;
      this.owner.rowEqualizer.setNode(getTranslationElementKey(options.question), side, options.htmlElement);
      if (isTarget)this.setTitleActionNodes(options.htmlElement);
    });
    const setSurveyHeaderNodes = (root: HTMLElement): void => {
      this.setHeaderRowNodes(getTranslationElementKey(survey), side, root, ".sd-title", ".sd-description", undefined);
      if (isTarget)this.setTitleActionNodes(root);
    };
    survey.onAfterRenderHeader.add((_, options) => setSurveyHeaderNodes(options.htmlElement));
    survey.onAfterRenderPage.add((_, options) => {
      this.setHeaderRowNodes(getTranslationElementKey(options.page), side, options.htmlElement, ".sd-page__title", ".sd-page__description", ".sd-page");
      if (isTarget)this.setTitleActionNodes(options.htmlElement);
      // The survey header shows on the first page only and is rebuilt when that page comes back, but
      // the renderers report it once, when it mounts (React, Vue): its new rows are found from the page.
      const surveyRoot = !!options.htmlElement && typeof options.htmlElement.closest === "function"
        ? options.htmlElement.closest(".sd-root-modern") : null;
      const header = !!surveyRoot ? <HTMLElement>surveyRoot.querySelector(".sd-container-modern__title") : null;
      if (!!header) setSurveyHeaderNodes(header);
    });
    survey.onAfterRenderPanel.add((_, options) => {
      if (isContentElement(options.panel)) return;
      this.setHeaderRowNodes(getTranslationElementKey(options.panel), side, options.htmlElement, ".sd-panel__title", ".sd-panel__description", ".sd-panel");
      if (isTarget)this.setTitleActionNodes(options.htmlElement);
    });
  }
  // The translate actions of a rendered target-pane element, each with the header that holds its
  // title and the description (see TranslationRowEqualizer.setTitleAction). Only the element's own
  // actions: a panel or a page root also holds those of the elements inside it, which their own
  // render hooks register. The survey header root holds no element at all.
  // A frameless question inside a panel (no frame of its own) also passes its wrapper in the row: its
  // action moves out into the panel's padding only when the question ends its line.
  private setTitleActionNodes(root: HTMLElement): void {
    if (!root || typeof root.querySelectorAll !== "function") return;
    const actions = root.querySelectorAll(".svc-translation-state");
    for (let i = 0; i < actions.length; i++) {
      const action = <HTMLElement>actions[i];
      const owner = <HTMLElement>action.closest(".sd-element, .sd-page");
      if (!!owner && owner !== root) continue;
      const header = <HTMLElement>action.closest(".sd-element__header, .sd-page__header, .sd-header__text");
      if (!header) continue;
      const isFrameless = !!owner && owner.classList.contains("sd-element--nested") && !owner.classList.contains("sd-element--nested-with-borders");
      const wrapper = isFrameless ? <HTMLElement>owner.closest(".sd-element-wrapper") : undefined;
      this.owner.rowEqualizer.setTitleAction(action, header, wrapper || undefined);
    }
  }
  private setHeaderRowNodes(key: string, side: number, root: HTMLElement, titleSelector: string,
    descriptionSelector: string, containerSelector: string): void {
    if (!root || typeof root.querySelectorAll !== "function") return;
    const title = this.findOwnRowNode(root, titleSelector, containerSelector);
    const description = this.findOwnRowNode(root, descriptionSelector, containerSelector);
    if (!!title)this.owner.rowEqualizer.setNode(key + ":title", side, title);
    if (!!description)this.owner.rowEqualizer.setNode(key + ":description", side, description);
  }
  // The row of the container itself, not of a nested one (a panel inside a panel).
  private findOwnRowNode(root: HTMLElement, selector: string, containerSelector: string): HTMLElement {
    const nodes = root.querySelectorAll(selector);
    for (let i = 0; i < nodes.length; i++) {
      const node = <HTMLElement>nodes[i];
      if (!containerSelector || typeof node.closest !== "function" || node.closest(containerSelector) === root) return node;
    }
    return undefined;
  }
  // The rows of the two survey copies paired for the lazy rendering (see setupLazyRowPairs).
  private lazyRowPairs: Array<Array<QuestionRowModel>> = [];
  // The lazy rendering decides row by row whether a row is rendered or still a skeleton, from
  // the row's own position - and a skeleton has no question root to pair, so a row rendered in
  // one pane facing a skeleton in the other is a mismatch the equalizer cannot see. The rows of
  // the two copies are paired here (the same JSON, the same row set) and a row that renders
  // makes its counterpart render too.
  public setupLazyRowPairs(source: SurveyModel, target: SurveyModel): void {
    this.clearLazyRowPairs();
    if (!source || !target) return;
    const pairRows = (sourceContainer: PanelModelBase, targetContainer: PanelModelBase): void => {
      const sourceRows = sourceContainer.rows;
      const targetRows = targetContainer.rows;
      const count = Math.min(sourceRows.length, targetRows.length);
      for (let i = 0; i < count; i++) {
        this.pairLazyRows(sourceRows[i], targetRows[i]);
      }
    };
    source.pages.forEach(page => {
      const targetPage = target.getPageByName(page.name);
      if (!!targetPage) pairRows(page, targetPage);
    });
    source.getAllPanels().forEach(panelObj => {
      const panel = <PanelModel>panelObj;
      if (isContentElement(panel)) return;
      const targetPanel = <PanelModel>target.getPanelByName(panel.name);
      if (!!targetPanel) pairRows(panel, targetPanel);
    });
  }
  private pairLazyRows(sourceRow: QuestionRowModel, targetRow: QuestionRowModel): void {
    const link = (from: QuestionRowModel, to: QuestionRowModel): void => {
      from.registerFunctionOnPropertyValueChanged("isNeedRender", () => {
        if (from.isNeedRender && !to.isNeedRender) to.isNeedRender = true;
      }, lazyRowPairKey);
    };
    link(sourceRow, targetRow);
    link(targetRow, sourceRow);
    if (sourceRow.isNeedRender !== targetRow.isNeedRender) {
      sourceRow.isNeedRender = true;
      targetRow.isNeedRender = true;
    }
    this.lazyRowPairs.push([sourceRow, targetRow]);
  }
  public clearLazyRowPairs(): void {
    this.lazyRowPairs.forEach(pair => pair.forEach(row => {
      row.unRegisterFunctionOnPropertyValueChanged("isNeedRender", lazyRowPairKey);
    }));
    this.lazyRowPairs = [];
  }
  // The vertical arrangement gives each pane its own scrollbar and keeps them in sync by
  // mirroring scrollTop (see TranslationSideBySide.setSourceScrollElement). Index 0 is the source
  // pane, 1 the target pane.
  private scrollElements: Array<HTMLElement> = [undefined, undefined];
  private scrollHandlers: Array<() => void> = [undefined, undefined];
  public setScrollElement(index: number, element: HTMLElement): void {
    const prev = this.scrollElements[index];
    if (prev === element) return;
    this.detachScrollHandler(index);
    this.scrollElements[index] = element || undefined;
    this.attachScrollHandler(index);
  }
  private attachScrollHandler(index: number): void {
    const element = this.scrollElements[index];
    if (!element || !this.owner.isScrollMirrorEnabled() || !!this.scrollHandlers[index]) return;
    const handler = (): void => this.syncScroll(index);
    this.scrollHandlers[index] = handler;
    element.addEventListener("scroll", handler);
  }
  private detachScrollHandler(index: number): void {
    const element = this.scrollElements[index];
    const handler = this.scrollHandlers[index];
    if (!!element && !!handler) element.removeEventListener("scroll", handler);
    this.scrollHandlers[index] = undefined;
  }
  // An orientation change: the mirror follows it on the elements already registered.
  public updateScrollMirror(): void {
    [0, 1].forEach(index => {
      this.detachScrollHandler(index);
      this.attachScrollHandler(index);
    });
  }
  // Mirrors scrollTop into the other pane. The mirrored pane's echo scroll event finds the
  // values already equal and stops, so no re-entrancy flag is needed.
  private syncScroll(index: number): void {
    const from = this.scrollElements[index];
    const to = this.scrollElements[1 - index];
    if (!from || !to || to.scrollTop === from.scrollTop) return;
    to.scrollTop = from.scrollTop;
  }
  // Detaches the scroll listeners. The lazy row pairs and the blank spaces belong to the copies, so
  // the model releases them when it disposes the copies (see TranslationSideBySide.disposeInstances).
  public dispose(): void {
    this.setScrollElement(0, undefined);
    this.setScrollElement(1, undefined);
  }
}
