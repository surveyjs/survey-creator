import * as React from "react";
import { Action, createPopupModelWithListModel, ListModel, menuListCss, PopupModel } from "survey-core";
import type { PageAdorner, QuestionToolboxItem, SurveyCreatorModel } from "survey-creator-core";
import { Popup, ReactElementFactory, SvgIcon, SurveyElementBase } from "survey-react-ui";

const commonQuestionTypes = new Set([
  "radiogroup", "rating", "slider", "checkbox", "dropdown", "tagbox", "boolean", "file", "imagepicker", "ranking"
]);
const lastSelectedQuestionTypes = new WeakMap<SurveyCreatorModel, string>();
const pickerAnimationTiming = { duration: 200, easing: "ease-in-out" };
const pickerTileOpenDuration = 240;
type PickerState = { picker: "closed" | "common" | "all"; closing: boolean; searchText: string };

export const EmptySurveyQuestionPickerContext = React.createContext<((open: boolean) => void) | null>(null);

export class AddQuestionButtonComponent extends SurveyElementBase<{ item: Action }, PickerState> {
  static contextType = EmptySurveyQuestionPickerContext;
  declare context: React.ContextType<typeof EmptySurveyQuestionPickerContext>;
  state: PickerState = { picker: "closed", closing: false, searchText: "" };
  private panel = React.createRef<HTMLElement>();
  private root = React.createRef<HTMLDivElement>();
  private searchInput = React.createRef<HTMLInputElement>();
  private pickerContentAnimations: Animation[] = [];
  private pickerLayoutAnimation?: Animation;
  private mobileSheet?: PopupModel<{ model: ListModel }>;
  private mobileSheetList?: HTMLElement;
  private mobileListResizeObserver?: ResizeObserver;
  private mobileListMutationObserver?: MutationObserver;
  private readonly trigger = new Action({
    locTitleName: "ed.addNewQuestion",
    innerCss: "svc-question-picker-trigger__action",
    iconName: "icon-plus-24x24",
    iconSize: "auto",
    appearance: { style: "brand", mode: "primary", size: "small" },
    ariaExpanded: false,
    action: () => this.togglePicker()
  });
  private readonly toggleQuestionTypes = new Action({
    innerCss: "svc-question-type-picker__show-all",
    appearance: { style: "brand", mode: "tertiary-muted", size: "x-small" },
    action: () => this.openPicker(this.state.picker === "all" ? "common" : "all")
  });
  private readonly clearSearch = new Action({
    locTitleName: "clearCaption",
    showTitle: false,
    iconName: "icon-cancel-24x24",
    iconSize: "auto",
    innerCss: "sd-filter__search-clear",
    appearance: { style: "neutral", mode: "tertiary", size: "small" },
    action: () => {
      this.updateSearch("");
      this.searchInput.current?.focus();
    }
  });

  public get model(): PageAdorner {
    return this.item.data;
  }
  public get item(): Action {
    return this.props.item;
  }
  protected getStateElement() {
    return this.item;
  }
  componentDidUpdate(prevProps: { item: Action }, prevState: PickerState): void {
    super.componentDidUpdate(prevProps, prevState);
    if (!this.model.creator.isMobileView && this.mobileSheet?.isVisible) {
      this.mobileSheet.hide();
    }
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.cancelPickerAnimation();
    this.stopObservingMobileList();
    this.mobileSheet?.dispose();
    this.trigger.dispose();
    this.toggleQuestionTypes.dispose();
    this.clearSearch.dispose();
  }
  private get questionTypesId(): string {
    return this.item.renderedId + "-question-types";
  }
  private get pickerId(): string {
    return this.item.renderedId + "-question-type-picker";
  }
  private getQuestionTypeGroups(items: Set<QuestionToolboxItem>) {
    return this.model.creator.toolbox.categories.map(category => ({
      name: category.name,
      choices: category.items.filter(item => items.has(item))
    })).filter(group => group.choices.length > 0);
  }
  private onQuestionTypesScroll = (event: React.UIEvent<HTMLDivElement>): void => {
    const list = event.target as HTMLElement;
    if (list === this.mobileSheetList) this.updateMobileListDividers();
  };
  private updateMobileListDividers = (): void => {
    const list = this.mobileSheetList;
    if (!list) return;
    // Allow for subpixel scroll offsets and integer scrollHeight/clientHeight.
    const hasMore = list.clientHeight > 0 && list.scrollHeight - list.clientHeight - list.scrollTop > 1;
    list.classList.toggle("svc-question-type-sheet__list--has-more", hasMore);
  };
  private observeMobileList(): void {
    const root = this.root.current;
    root?.ownerDocument.defaultView?.requestAnimationFrame(() => {
      const sheet = this.mobileSheet;
      if (!sheet?.isVisible) return;
      const listContainer = root?.querySelector(".svc-question-type-sheet .sd-menu-list__container");
      if (!listContainer) return;
      const list = listContainer.querySelector<HTMLElement>(".sd-menu-list");
      if (!list || list === this.mobileSheetList) return;
      this.mobileSheetList = list;
      this.mobileListResizeObserver = new ResizeObserver(this.updateMobileListDividers);
      this.mobileListResizeObserver.observe(list);
      const updateList = () => {
        listContainer.querySelector(".sv-list__filter-clear-button")?.setAttribute(
          "aria-label", sheet.contentComponentData.model.getLocalizationString("clearCaption")
        );
        this.updateMobileListDividers();
      };
      this.mobileListMutationObserver = new MutationObserver(updateList);
      this.mobileListMutationObserver.observe(listContainer, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
      updateList();
    });
  }
  private stopObservingMobileList(): void {
    this.mobileListResizeObserver?.disconnect();
    this.mobileListMutationObserver?.disconnect();
    if (this.mobileSheetList) {
      this.mobileSheetList.scrollTop = 0;
      this.mobileSheetList.classList.remove("svc-question-type-sheet__list--has-more");
      this.mobileSheetList = undefined;
    }
  };
  private getMobileSheet(): PopupModel<{ model: ListModel }> {
    if (this.mobileSheet) return this.mobileSheet;
    const sheet = createPopupModelWithListModel({
      items: [],
      allowSelection: false,
      cssClasses: { ...menuListCss, searchClearButtonIcon: "sv-list__filter-clear-button" }
    }, {
      displayMode: "overlay",
      showPointer: false,
      cssClass: "sv-popup--sheet svc-question-type-sheet"
    });
    const list = sheet.contentComponentData.model as ListModel;
    list.forceShowFilter = true;
    list.setSearchEnabled(true);
    const refocusSearch = list.onClickSearchClearButton.bind(list);
    list.onClickSearchClearButton = (event: React.MouseEvent<HTMLButtonElement>) => {
      list.filterString = "";
      refocusSearch(event);
    };
    sheet.overlayDisplayMode = "dropdown-overlay";
    sheet.showCloseButton = true;
    sheet.isFocusedContent = false;
    sheet.getTargetCallback = () => this.trigger.getInputElement();
    sheet.onFooterActionsCreated.add((_, { actions }) => {
      const cancel = actions.find(action => action.id === "cancel");
      if (cancel) cancel.appearance = { ...cancel.appearance, mode: "secondary" };
    });
    sheet.onVisibilityChanged.add((_, { isVisible }) => {
      this.trigger.ariaExpanded = isVisible;
      if (isVisible) {
        this.observeMobileList();
      } else {
        this.stopObservingMobileList();
        this.context?.(false);
        this.trigger.getInputElement()?.focus({ preventScroll: true });
      }
    });
    this.mobileSheet = sheet;
    return sheet;
  }
  private togglePicker(): void {
    if (!this.model.creator.isMobileView) {
      if (this.state.picker === "closed" || this.state.closing) {
        this.openPicker("common");
      } else {
        this.closePicker();
      }
      return;
    }
    const creator = this.model.creator;
    const sheet = this.getMobileSheet();
    const items = creator.getAvailableToolboxItems().filter(item => item.isVisible);
    const groups = this.getQuestionTypeGroups(new Set(items));
    const list = sheet.contentComponentData.model;
    sheet.title = creator.getLocString("ed.chooseQuestionType");
    list.listAriaLabel = sheet.title;
    list.setItems(groups.flatMap((group, groupIndex) => group.choices.map((item, index) => ({
      id: item.name,
      title: item.title,
      iconName: item.iconName,
      iconSize: "auto",
      enabled: item.enabled,
      needSeparator: groupIndex > 0 && index === 0,
      action: () => this.addQuestion(item)
    }))));
    this.context?.(true);
    sheet.show();
  }
  private canAnimate(panel: HTMLElement): boolean {
    return !panel.closest(".svc-creator--disable-animations") &&
      !panel.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  private cancelPickerAnimation(): void {
    this.pickerContentAnimations.forEach(animation => animation.cancel());
    this.pickerLayoutAnimation?.cancel();
    this.pickerContentAnimations = [];
    this.pickerLayoutAnimation = undefined;
  }
  private getPickerContent(panel: HTMLElement): { tiles: HTMLElement[]; grids: HTMLElement[]; controls: HTMLElement[] } {
    const visibleElements = (selector: string): HTMLElement[] =>
      Array.from(panel.querySelectorAll<HTMLElement>(selector)).filter(element => !element.closest(".svc-question-type-picker__additional[inert]"));
    return {
      tiles: visibleElements(".svc-question-type-picker__choice"),
      grids: visibleElements(".svc-question-type-picker__grid"),
      controls: visibleElements(".svc-question-type-picker__search, .svc-question-type-picker__show-all, .svc-question-type-picker__last-used h3")
    };
  }
  private getCurrentPickerFrames(panel: HTMLElement): Map<HTMLElement, Keyframe> {
    const { tiles, grids, controls } = this.getPickerContent(panel);
    const view = panel.ownerDocument.defaultView;
    return new Map([...tiles, ...grids, ...controls].map(element => {
      const style = view?.getComputedStyle(element);
      return [element, {
        transform: style?.transform ?? "none",
        opacity: style?.opacity ?? "1",
        filter: style?.filter ?? "none"
      }];
    }));
  }
  private animatePicker(panel: HTMLElement, startHeight: number, endHeight: number, closing: boolean,
    previousFrames?: Map<HTMLElement, Keyframe>): void {
    const trigger = this.trigger.getInputElement();
    if (!trigger) return;
    const origin = trigger.getBoundingClientRect();
    const originX = origin.left + origin.width / 2;
    const originY = origin.top + origin.height * 0.75;
    const content = this.getPickerContent(panel);
    const tileDuration = closing ? pickerAnimationTiming.duration : pickerTileOpenDuration;
    const tiles = content.tiles.map(tile => ({
      tile,
      bounds: tile.getBoundingClientRect(),
      width: tile.offsetWidth,
      height: tile.offsetHeight,
      opacity: tile.ownerDocument.defaultView?.getComputedStyle(tile).opacity ?? "1"
    }));
    this.pickerContentAnimations = tiles.map(({ tile, bounds, width, height, opacity }) => {
      // Convert viewport distances to CSS pixels so the origin also follows Designer zoom.
      const zoomX = bounds.width / width || 1;
      const zoomY = bounds.height / height || 1;
      const x = (originX - bounds.left - bounds.width / 2) / zoomX;
      const y = (originY - bounds.top - bounds.height / 2) / zoomY;
      const compactFrame = {
        transform: `translate(${x * 0.9}px, ${y * 0.94}px) scale(0.24)`,
        opacity: 0
      };
      const visibleFrame = {
        transform: "translate(0px, 0px) scale(1)",
        opacity
      };
      const previous = previousFrames?.get(tile);
      return tile.animate([
        previous ? { transform: previous.transform, opacity: previous.opacity } : closing ? visibleFrame : compactFrame,
        closing ? compactFrame : visibleFrame
      ], { ...pickerAnimationTiming, duration: tileDuration, fill: "both" });
    });
    const tileAnimation = this.pickerContentAnimations[0];
    const gridFrames = [{ filter: "blur(8px)" }, { filter: "blur(5px)", offset: 0.5 }, { filter: "blur(0px)" }];
    const controlHiddenFrame = { transform: "translateY(-6px)", opacity: 0 };
    const controlVisibleFrame = { transform: "translateY(0)", opacity: 1 };
    const animateContent = (element: HTMLElement, frames: Keyframe[], duration = pickerAnimationTiming.duration): Animation => {
      const previous = previousFrames?.get(element);
      if (previous) {
        const firstFrame = frames[0];
        frames[0] = {
          ...firstFrame,
          ...(firstFrame.filter !== undefined ? { filter: previous.filter } : {
            transform: previous.transform,
            opacity: previous.opacity
          })
        };
      }
      return element.animate(frames, { ...pickerAnimationTiming, duration, fill: "both" });
    };
    this.pickerContentAnimations.push(
      ...content.grids.map(grid => {
        const currentBlur = previousFrames?.get(grid)?.filter;
        const frames = closing ? [...gridFrames].reverse() : [...gridFrames];
        const atRest = currentBlur === undefined || currentBlur === "none" || currentBlur === "blur(0px)";
        return animateContent(grid, atRest ? frames : [frames[0], frames[2]], tileDuration);
      }),
      ...content.controls.map(control => animateContent(control, closing
        ? [controlVisibleFrame, controlHiddenFrame] : [controlHiddenFrame, controlVisibleFrame]))
    );
    const layout = this.root.current?.animate([
      { height: `${startHeight}px` },
      { height: `${endHeight}px` }
    ], { ...pickerAnimationTiming, fill: closing ? "forwards" : "none" });
    this.pickerLayoutAnimation = layout;
    const finalAnimation = closing ? layout : tileAnimation ?? layout;
    if (finalAnimation) finalAnimation.onfinish = () => {
      if (this.pickerLayoutAnimation !== layout) return;
      if (closing) {
        this.setState({ picker: "closed", closing: false }, () => this.cancelPickerAnimation());
      } else {
        this.cancelPickerAnimation();
      }
    };
  }
  private openPicker = (picker: "common" | "all"): void => {
    const opening = this.state.picker === "closed" || this.state.closing;
    const openingHeight = this.root.current?.offsetHeight ?? 0;
    const previousFrames = this.state.closing && this.panel.current ? this.getCurrentPickerFrames(this.panel.current) : undefined;
    if (opening) this.cancelPickerAnimation();
    const showAll = picker === "all";
    this.toggleQuestionTypes.title = this.model.creator.getLocString(
      showAll ? "ed.showFewerQuestionTypes" : "ed.showAllQuestionTypes"
    );
    this.toggleQuestionTypes.ariaExpanded = showAll;
    this.toggleQuestionTypes.ariaControls = this.questionTypesId;
    this.trigger.ariaExpanded = true;
    this.trigger.ariaControls = this.pickerId;
    this.setState({ picker, closing: false, searchText: opening ? "" : this.state.searchText }, () => {
      if (opening) {
        const panel = this.panel.current;
        if (panel) panel.inert = false;
        this.searchInput.current?.focus({ preventScroll: true });
        if (panel && openingHeight && this.canAnimate(panel) && panel.animate) {
          this.animatePicker(panel, openingHeight, this.root.current?.offsetHeight ?? openingHeight, false, previousFrames);
        }
      } else {
        const toggle = this.toggleQuestionTypes.getInputElement();
        toggle?.focus({ preventScroll: true });
      }
    });
  };
  private closePicker = (): void => {
    const panel = this.panel.current;
    if (!panel || this.state.closing) return;
    this.trigger.ariaExpanded = false;
    this.trigger.ariaControls = undefined;
    if (!this.canAnimate(panel) || !panel.animate) {
      this.cancelPickerAnimation();
      this.setState({ picker: "closed" }, () => this.trigger.getInputElement()?.focus({ preventScroll: true }));
      return;
    }

    const startHeight = this.root.current?.offsetHeight ?? panel.offsetHeight;
    const previousFrames = this.getCurrentPickerFrames(panel);
    this.cancelPickerAnimation();
    this.setState({ closing: true }, () => {
      const trigger = this.trigger.getInputElement();
      trigger?.focus({ preventScroll: true });
      const endHeight = trigger?.offsetHeight ?? 0;
      this.animatePicker(panel, startHeight, endHeight, true, previousFrames);
      panel.inert = true;
    });
  };
  private addQuestion(item: QuestionToolboxItem): void {
    const creator = this.model.creator;
    this.model.addQuestionFromPicker(item);
    if (creator.rememberLastQuestionType) lastSelectedQuestionTypes.set(creator, item.name);
  }
  private renderChoice(item: QuestionToolboxItem): React.JSX.Element {
    return (
      <button
        key={item.name}
        type="button"
        className="svc-question-type-picker__choice"
        disabled={!item.enabled}
        onClick={() => {
          this.cancelPickerAnimation();
          this.trigger.ariaExpanded = false;
          this.trigger.ariaControls = undefined;
          this.setState({ picker: "closed" });
          this.addQuestion(item);
        }}
      >
        <span className="svc-question-type-picker__icon" aria-hidden="true">
          <SvgIcon iconName={item.iconName} size={24} />
        </span>
        <span className="svc-question-type-picker__label" title={item.title}>{item.title}</span>
      </button>
    );
  }
  private updateSearch(searchText: string): void {
    this.cancelPickerAnimation();
    this.setState({ searchText });
  }
  private renderSearch(): React.JSX.Element {
    const label = this.model.creator.getLocString("ed.searchQuestionTypes");
    return (
      <div className={`${menuListCss.filter} svc-question-type-picker__search`}>
        <div className={menuListCss.filterBox}>
          <span className={menuListCss.filterIcon} aria-hidden="true">
            <SvgIcon iconName="icon-search" size="auto" />
          </span>
          <input
            ref={this.searchInput}
            className={menuListCss.filterInput}
            type="text"
            autoComplete="off"
            aria-label={label}
            aria-controls={this.questionTypesId}
            placeholder={label}
            value={this.state.searchText}
            onChange={event => this.updateSearch(event.currentTarget.value)}
          />
          {this.state.searchText && ReactElementFactory.Instance.createElement("sv-action-bar-item", { item: this.clearSearch })}
        </div>
      </div>
    );
  }
  private renderPicker(): React.JSX.Element {
    const creator = this.model.creator;
    const title = creator.getLocString("ed.chooseQuestionType");
    const items = creator.getAvailableToolboxItems().filter(item => item.isVisible);
    const query = this.state.searchText.trim().toLocaleLowerCase();
    const matches = query ? items.filter(item => item.title.toLocaleLowerCase().includes(query)) : [];
    const showAll = this.state.picker === "all";
    const lastSelectedName = lastSelectedQuestionTypes.get(creator);
    const lastType = creator.currentAddQuestionType;
    const lastChoice = creator.rememberLastQuestionType && lastType && (
      items.find(item => item.enabled && item.name === lastSelectedName && item.typeName === lastType) ??
      items.find(item => item.enabled && item.name === lastType)
    );
    const commonChoices = items.filter(item => commonQuestionTypes.has(item.name));
    const additionalChoices = new Set(items.filter(item => !commonQuestionTypes.has(item.name)));
    const additionalGroups = this.getQuestionTypeGroups(additionalChoices);
    const expandAdditionalChoices = showAll || !commonChoices.length;

    return (
      <section
        ref={this.panel}
        id={this.pickerId}
        className="svc-question-type-picker"
        aria-label={title}
        onClick={event => event.stopPropagation()}
        onMouseOver={event => this.model.hoverStopper(event.nativeEvent, event.currentTarget)}
      >
        {this.renderSearch()}
        {!query && lastChoice && (
          <section className="svc-question-type-picker__last-used" aria-labelledby={this.pickerId + "-last-used"}>
            <h3 id={this.pickerId + "-last-used"}>{creator.getLocString("ed.lastUsedQuestionType")}</h3>
            <div className="svc-question-type-picker__grid">{this.renderChoice(lastChoice)}</div>
          </section>
        )}
        <div id={this.questionTypesId}>
          {query && (matches.length ? (
            <div className="svc-question-type-picker__grid">
              {matches.map(item => this.renderChoice(item))}
            </div>
          ) : (
            <p className="svc-question-type-picker__empty-result" role="status">{creator.getLocString("ed.noMatchingQuestionTypes")}</p>
          ))}
          {!query && commonChoices.length > 0 && (
            <div className="svc-question-type-picker__grid">
              {commonChoices.map(item => this.renderChoice(item))}
            </div>
          )}
          {!query && additionalGroups.length > 0 && (
            <div
              className="svc-question-type-picker__additional"
              aria-hidden={!expandAdditionalChoices}
              ref={element => { if (element) element.inert = !expandAdditionalChoices; }}
            >
              <div className="svc-question-type-picker__additional-content">
                <div className="svc-question-type-picker__grid">
                  {additionalGroups.map((group, index) => (
                    <React.Fragment key={group.name}>
                      {(index > 0 || commonChoices.length > 0) && <hr className="svc-question-type-picker__divider" />}
                      {group.choices.map(item => this.renderChoice(item))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        {!query && commonChoices.length > 0 && additionalChoices.size > 0 &&
          ReactElementFactory.Instance.createElement("sv-action-bar-item", { item: this.toggleQuestionTypes })}
      </section>
    );
  }
  protected renderElement(): React.JSX.Element {
    const { picker } = this.state;
    return (
      <div
        ref={this.root}
        className="svc-question-picker"
        onScrollCapture={this.onQuestionTypesScroll}
        onKeyDown={event => {
          if (event.key === "Escape" && picker !== "closed") {
            event.preventDefault();
            event.stopPropagation();
            this.closePicker();
          }
        }}
      >
        <div
          className="svc-question-picker-trigger"
          onMouseOver={event => this.model.hoverStopper(event.nativeEvent, event.currentTarget)}
        >
          {ReactElementFactory.Instance.createElement("sv-action-bar-item", { item: this.trigger })}
        </div>
        {picker !== "closed" && this.renderPicker()}
        {this.model.creator.isMobileView && <Popup model={this.getMobileSheet()} />}
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement("svc-add-new-question-btn", props => (
  React.createElement(AddQuestionButtonComponent, props)
));
