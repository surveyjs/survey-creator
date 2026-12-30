import * as React from "react";
import { Action, createPopupModelWithListModel, ListModel, menuListCss, PopupModel } from "survey-core";
import type { PageAdorner, QuestionToolboxItem, SurveyCreatorModel } from "survey-creator-core";
import { Popup, ReactElementFactory, SvgIcon, SurveyElementBase } from "survey-react-ui";

const commonQuestionTypes = new Set([
  "radiogroup", "rating", "slider", "checkbox", "dropdown", "tagbox", "boolean", "file", "imagepicker", "ranking"
]);
const lastSelectedQuestionTypes = new WeakMap<SurveyCreatorModel, string>();
const pickerAnimationTiming = { duration: 200, easing: "ease-in-out" };
const hiddenPickerFrame: Keyframe = {
  transform: "translateY(-8px) scale(0.96)",
  opacity: 0,
  "--svc-question-type-picker-blur": "8px"
};
const visiblePickerFrame: Keyframe = {
  transform: "translateY(0) scale(1)",
  opacity: 1,
  "--svc-question-type-picker-blur": "0px"
};

type PickerState = { picker: "closed" | "common" | "all"; closing: boolean; searchText: string };

export const EmptySurveyQuestionPickerContext = React.createContext<((open: boolean) => void) | null>(null);

export class AddQuestionButtonComponent extends SurveyElementBase<{ item: Action }, PickerState> {
  static contextType = EmptySurveyQuestionPickerContext;
  declare context: React.ContextType<typeof EmptySurveyQuestionPickerContext>;
  state: PickerState = { picker: "closed", closing: false, searchText: "" };
  private panel = React.createRef<HTMLElement>();
  private root = React.createRef<HTMLDivElement>();
  private searchInput = React.createRef<HTMLInputElement>();
  private pickerAnimation?: Animation;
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
    this.pickerAnimation?.cancel();
    this.pickerLayoutAnimation?.cancel();
    this.pickerAnimation = undefined;
    this.pickerLayoutAnimation = undefined;
  }
  private animatePicker(panel: HTMLElement, start: Keyframe, end: Keyframe, startHeight: number, endHeight: number, options: KeyframeAnimationOptions): Animation {
    this.pickerLayoutAnimation = this.root.current?.animate([
      { height: `${startHeight}px` },
      { height: `${endHeight}px` }
    ], options);
    this.pickerAnimation = panel.animate([start, end], options);
    return this.pickerAnimation;
  }
  private onAdditionalChoicesTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget || event.propertyName !== "grid-template-rows") return;
    const toggle = this.toggleQuestionTypes.getInputElement();
    if (toggle && toggle.ownerDocument.activeElement === toggle) {
      toggle.scrollIntoView({ block: "nearest" });
    }
  };
  private openPicker = (picker: "common" | "all"): void => {
    const opening = this.state.picker === "closed" || this.state.closing;
    const openingHeight = this.root.current?.getBoundingClientRect().height ?? 0;
    const panelStyle = this.state.closing && this.panel.current?.ownerDocument.defaultView?.getComputedStyle(this.panel.current);
    const start = panelStyle ? {
      transform: panelStyle.transform,
      opacity: panelStyle.opacity,
      "--svc-question-type-picker-blur": panelStyle.getPropertyValue("--svc-question-type-picker-blur")
    } : hiddenPickerFrame;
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
        if (panel) {
          if (openingHeight && this.canAnimate(panel) && panel.animate) {
            this.animatePicker(panel, start, visiblePickerFrame, openingHeight,
              this.root.current?.offsetHeight ?? openingHeight, pickerAnimationTiming);
          }
          panel.scrollIntoView({ block: "nearest" });
        }
      } else {
        const toggle = this.toggleQuestionTypes.getInputElement();
        toggle?.focus({ preventScroll: true });
        toggle?.scrollIntoView({ block: "nearest" });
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
      this.setState({ picker: "closed" }, () => this.trigger.getInputElement()?.focus());
      return;
    }

    const startHeight = this.root.current?.getBoundingClientRect().height ?? panel.offsetHeight;
    const style = panel.ownerDocument.defaultView?.getComputedStyle(panel);
    const start = {
      transform: style?.transform ?? visiblePickerFrame.transform,
      opacity: style?.opacity ?? "1",
      "--svc-question-type-picker-blur": style?.getPropertyValue("--svc-question-type-picker-blur") || "0px"
    };
    this.cancelPickerAnimation();
    this.setState({ closing: true }, () => {
      const trigger = this.trigger.getInputElement();
      trigger?.focus();
      panel.inert = true;
      const endHeight = trigger?.getBoundingClientRect().height ?? 0;
      const animation = this.animatePicker(panel, start, hiddenPickerFrame, startHeight, endHeight,
        { ...pickerAnimationTiming, fill: "forwards" });
      animation.onfinish = () => {
        if (this.pickerAnimation !== animation) return;
        this.setState({ picker: "closed", closing: false }, () => this.cancelPickerAnimation());
      };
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
              onTransitionEnd={this.onAdditionalChoicesTransitionEnd}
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
