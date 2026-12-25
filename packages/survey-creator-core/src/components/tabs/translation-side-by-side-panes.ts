import {
  ILocalizableString, LocalizableString, PanelModel, PanelModelBase, Question, QuestionHtmlModel, QuestionRowModel, SurveyModel
} from "survey-core";
import { isContentElement } from "../../utils/creator-utils";
import { ITranslationDropdownOwner, translationDropdownComponentName } from "./translation-dropdown";
import { ITranslationHtmlOwner, translationHtmlComponentName } from "./translation-html";
import { getChoiceElements, getTranslationElementKey } from "./translation-tree-walk";
import { TranslationRowEqualizer, equalizerSourceSide, equalizerTargetSide } from "./translation-row-equalizer";
import { setTranslationSurface } from "./translation-surface";

// A non-breaking space: rendered instead of an empty header string of the source pane to keep
// the row one text line high (see setupSourceEmptySpaces).
const emptySpaceText = "\u00A0";

// The key of the isNeedRender subscriptions that pair the lazily rendered rows of the two
// panes (see SideBySidePanes.setupLazyRowPairs).
const lazyRowPairKey = "svc-translation-lazy-rows";

// The survey, a page or a panel with a title or a description in any locale: the panes render its
// title row (see setupTitlePlaceholders) and its target copy gets a translate action. An element
// without either renders no header row in either pane.
export function elementHasHeaderStrings(element: { locTitle: ILocalizableString, locDescription: ILocalizableString }): boolean {
  return !(<LocalizableString>element.locTitle).isEmpty || !(<LocalizableString>element.locDescription).isEmpty;
}

// What the panes read off the side-by-side model (see TranslationSideBySide).
export interface ISideBySidePanesOwner {
  // The model's createSurvey: the pane survey is created for the model (onSurveyInstanceCreated gets
  // it) with an id space of its own, then onCreated sets it up.
  createSurvey(reason: string, onCreated: (survey: SurveyModel) => void): SurveyModel;
  // The flattened dropdown/tagbox choice lists of both panes render through it.
  readonly dropdownOwner: ITranslationDropdownOwner;
  // The html questions of the target pane render through it.
  readonly htmlOwner: ITranslationHtmlOwner;
  readonly rowEqualizer: TranslationRowEqualizer;
  // The model's own set-up of the source and the target pane, the last step of their creation.
  setupSourceSurvey(survey: SurveyModel): void;
  setupTargetSurvey(survey: SurveyModel): void;
}

// The two survey copies of the form view: how they are built (design mode, the runner css classes,
// the header, the placeholders and blank spaces that keep their rows aligned), the row-equalizer
// wiring of their rendered rows and the pairing of their lazily rendered rows. Owned by
// TranslationSideBySide, which keeps the copies themselves (sourceSurvey / targetSurvey).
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
      this.expandChoicePanels(survey);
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
        this.setupHtmlQuestions(survey);
        this.owner.setupTargetSurvey(survey);
      }
    });
  }
  // A choice panel (choices[].elements) shows only while its choice is selected (survey-core's
  // updateItemIsPanelShowing, run on every rendered value change), so the panes would hide the
  // nested elements and their strings. Every choice that has elements shows its panel in both
  // panes, whatever the value: the nested strings are translated in place and the rows of the two
  // panes stay aligned. Read through createdPanel (see getChoiceElements): a choice without
  // elements gets no panel.
  // survey-core workaround: a choice has no option to keep its panel shown, so the setter of each
  // such choice of a pane is overridden to show the panel while the choice has elements.
  // The question first-renders its showing choice panels when it is first rendered itself, and a
  // design-mode pane first-renders its questions while the JSON loads, before the panels show here:
  // each panel is first-rendered here, or it would build no rows and render as an empty frame.
  private expandChoicePanels(survey: SurveyModel): void {
    this.forEachChoicePanel(survey.getAllQuestions(false, true), (question: any, index: number) => {
      const item = question.choices[index];
      const setIsPanelShowing = item.setIsPanelShowing;
      item.setIsPanelShowing = (val: boolean): void => setIsPanelShowing.call(item, val || item.hasElements);
      item.setIsPanelShowing(true);
      item.panelFirstRendering();
    });
  }
  // Every choice of the questions that has elements (see getChoiceElements): its question and its
  // index. The callers pass survey.getAllQuestions(false, true): includeDesignTime lists the
  // questions of the choice panels (a select question in a choice panel has choice panels of its
  // own) and of the dynamic panel templates, which the panes render.
  private forEachChoicePanel(questions: Array<Question>, callback: (question: Question, index: number) => void): void {
    questions.forEach((question: any) => {
      if (!Array.isArray(question.choices)) return;
      question.choices.forEach((item: any, index: number) => {
        if (getChoiceElements(item).length > 0) callback(question, index);
      });
    });
  }
  // An html question has no title row to hold its translate action and renders its html without a
  // string renderer: the target pane renders it with a component of its own. The source pane shows
  // the question as it is.
  private setupHtmlQuestions(survey: SurveyModel): void {
    const isHtmlQuestion = (element: any): boolean => element instanceof QuestionHtmlModel && !isContentElement(element);
    survey.onElementWrapperComponentName.add((_, opt) => {
      if (opt.wrapperName === "content-component" && isHtmlQuestion(opt.element)) {
        opt.componentName = translationHtmlComponentName;
      }
    });
    survey.onElementWrapperComponentData.add((_, opt) => {
      if (opt.wrapperName === "component" && isHtmlQuestion(opt.element)) {
        opt.data = { translation: this.owner.htmlOwner };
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
    // A survey without a title and a description in any locale has no header to translate: the
    // target pane must not offer one the source survey does not have.
    const hasHeaderStrings = elementHasHeaderStrings(survey);
    const basePropertyVisible = survey.isPropertyVisible.bind(survey);
    survey.isPropertyVisible = (propName: string): boolean => {
      if (headerProperties.indexOf(propName) >= 0 && !survey.getPropertyValue("showSurveyHeader")) return false;
      if ((propName === "title" || propName === "description") && !hasHeaderStrings) return false;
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
  // Every panel a pane renders: includeDesignTime lists the panels nested in choices and the ones of the
  // dynamic panel templates and the detail panels.
  private getAllPanels(survey: SurveyModel): Array<PanelModel> {
    return <Array<PanelModel>>survey.getAllPanels(false, true);
  }
  // Empty titles must still host the translate actions, but only of an element with a header to
  // translate: the survey, a page or a panel with a title or a description in any locale (see
  // elementHasHeaderStrings). Its empty title gets a placeholder text (shown by the target pane's
  // string editor). An element without either is left alone in both panes - no row, no placeholder
  // and no translate action: the target pane must not show a header the source survey does not have.
  // The survey header hides through isPropertyVisible (see showSurveyHeaderOnFirstPageOnly). Pages
  // and panels render their title row only when the title has a text in the pane's locale (empty
  // page titles are hidden through showEmptyTitlesInDesignMode), so an element with header strings
  // (a title in another locale or a description) gets the row forced in both panes to keep them aligned.
  private setupTitlePlaceholders(survey: SurveyModel): void {
    if (elementHasHeaderStrings(survey)) {
      (<any>survey.locTitle).placeholder = "pe.surveyTitlePlaceholder";
    }
    survey.showEmptyTitlesInDesignMode = false;
    const setupTitleRow = (container: PanelModelBase, placeholder: string): void => {
      if (!elementHasHeaderStrings(container)) return;
      (<any>container.locTitle).placeholder = placeholder;
      if (!container.hasTitle) {
        // Not setPropertyValue: survey-core resets the stored value when the container is attached to the
        // survey again. A dynamic panel does this with its template on the first rendering of its page.
        Object.defineProperty(container, "hasTextInTitle", { get: (): boolean => true, configurable: true });
      }
    };
    survey.pages.forEach(page => setupTitleRow(page, "pe.pageTitlePlaceholder"));
    this.getAllPanels(survey).forEach(panel => setupTitleRow(panel, "pe.panelTitlePlaceholder"));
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
    // By position, as the two panes load the same JSON: getPanelByName does not find the panels of the
    // templates, and their names repeat.
    const targetPanels = this.getAllPanels(targetSurvey);
    this.getAllPanels(sourceSurvey).forEach((panel, index) => {
      // Only panels with a title row: a panel without translatable strings renders no row in
      // either pane, and a blank space would force one (hasTitle checks the rendered text).
      if (!(<any>panel.locTitle).placeholder) return;
      const targetPanel = targetPanels[index];
      if (!targetPanel || targetPanel.name !== panel.name) return;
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
      const header = <HTMLElement>action.closest(".sd-element__header, .sd-page__header, .sd-header__text, .st-html-question");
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
    // By position (see setupSourceEmptySpaces).
    const targetPanels = this.getAllPanels(target);
    this.getAllPanels(source).forEach((panel, index) => {
      if (isContentElement(panel)) return;
      const targetPanel = targetPanels[index];
      if (!!targetPanel && targetPanel.name === panel.name) pairRows(panel, targetPanel);
    });
    // The internal panels of the choices: unnamed (their names come from ids, which differ in the
    // two panes), so paired through their question and the choice index. The questions are paired
    // by position, as the two panes load the same JSON: getQuestionByName does not find the
    // questions of a dynamic panel template.
    const sourceQuestions = source.getAllQuestions(false, true);
    const targetQuestions = target.getAllQuestions(false, true);
    const targetOf = new Map<Question, Question>();
    sourceQuestions.forEach((question: Question, index: number) => targetOf.set(question, targetQuestions[index]));
    this.forEachChoicePanel(sourceQuestions, (question: any, index: number) => {
      const targetQuestion = <any>targetOf.get(question);
      if (!targetQuestion || targetQuestion.name !== question.name || !Array.isArray(targetQuestion.choices)) return;
      const targetItem = targetQuestion.choices[index];
      if (getChoiceElements(targetItem).length > 0) pairRows(question.choices[index].createdPanel, targetItem.createdPanel);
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
}
