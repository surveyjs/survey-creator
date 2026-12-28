import { Base, SurveyModel, Action, ComputedUpdater, CurrentPageChangedEvent, PageVisibleChangedEvent, QuestionDropdownModel, ActionContainer } from "survey-core";
import { notShortCircuitAnd } from "../../utils/utils";
import { SurveyCreatorModel } from "../../creator-base";
import { ICreatorPlugin } from "../../creator-settings";
import { PropertyGridModel } from "../../property-grid";
import { PropertyGridViewModel } from "../../property-grid/property-grid-view-model";
import { SidebarPageModel } from "../side-bar/side-bar-page-model";
import { TabDesignerViewModel } from "./designer";
import { DesignerStateManager } from "./designer-state-manager";
import { TabControlModel } from "../side-bar/tab-control-model";
import { getLocString } from "../../editorLocalization";
import { creatorThemeModelPropertyGridDefinition } from "../../creator-theme/creator-theme-model-definition";
import { creatorPresetsModelPropertyGridDefinition } from "../../ui-presets-creator/creator-presets-model-definition";
import { CreatorThemeModel } from "../../creator-theme/creator-theme-model";
import { CreatorPresetsModel } from "../../ui-presets-creator/creator-presets-model";
import { ICreatorTheme, getPredefinedCreatorThemeChoices } from "../../creator-theme/creator-themes";
import { getPredefinedBackgoundColorsChoices, getPredefinedColorsItemValues } from "./themes";
import { UIPreset, PredefinedCreatorPresets } from "../../ui-presets-creator/presets";
import { ComponentContainerModel } from "../component-container/component-container";
import { ISurveyPropertyGridDefinition } from "../../question-editor/definition";
import type { ExpressionBannerModel } from "../expression-banner";

// The properties whose changes add, remove or rename the names an expression refers to: questions, panels and
// calculated values, and the parts of a question's value an expression can name ({matrix.row.column}, {multipletext.item})
const surveyStructureProperties = ["pages", "elements", "templateElements", "calculatedValues", "name", "valueName", "rows", "columns", "items"];
function isSurveyStructureChange(obj: Base, propName: string): boolean {
  if (surveyStructureProperties.indexOf(propName) > -1) return true;
  // a renamed matrix row: the rows are item values, the value is the row's name
  return propName === "value" && (<any>obj).ownerPropertyName === "rows";
}

export class TabDesignerPlugin implements ICreatorPlugin {
  public model: TabDesignerViewModel;
  public propertyGridViewModel: PropertyGridViewModel;
  private propertyGrid: PropertyGridModel;
  private _showOneCategoryInPropertyGrid: boolean = true;
  private propertyGridTab: SidebarPageModel;
  private toolboxTab: SidebarPageModel;
  private propertyGridPlaceholderPage: SidebarPageModel;
  private themeModel: CreatorThemeModel;
  private themePropertyGridViewModel: PropertyGridViewModel;
  private settingsPropertyGridTab: SidebarPageModel;
  private surveySettingsAction: Action;
  private saveSurveyAction: Action;
  public previewAction: Action;
  private designerAction: Action;
  public designerStateManager: DesignerStateManager;
  private tabControlModelValue: TabControlModel;
  private prevActivePage: string;
  private presetModel: CreatorPresetsModel;
  private wysiwygModeValue = false;
  private wysiwygModeListeners: Array<(value: boolean) => void> = [];

  public get wysiwygMode(): boolean {
    return this.wysiwygModeValue;
  }
  public set wysiwygMode(value: boolean) {
    if (this.wysiwygModeValue === value) return;
    this.wysiwygModeValue = value;
    if (this.model) {
      this.model.wysiwygMode = value;
    }
    this.syncWysiwygDropdownScroll();
    this.wysiwygModeListeners.forEach(listener => listener(value));
  }
  // An open dropdown follows its input while the design surface scrolls. The option is reported
  // only while WYSIWYG editing is on; an unset value stays out of the survey JSON.
  public syncWysiwygDropdownScroll(): void {
    const target = this.creator.survey;
    if (!target || target.isDisposed || (<any>target).__svcWysiwygDropdownScroll) return;
    const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(target), "updateDropdownPopupPositionOnScroll");
    if (!desc || !desc.get || !desc.set) return;
    (<any>target).__svcWysiwygDropdownScroll = true;
    const plugin = this;
    Object.defineProperty(target, "updateDropdownPopupPositionOnScroll", {
      configurable: true,
      enumerable: desc.enumerable,
      get: function (this: SurveyModel): boolean {
        const stored = (<any>this).getPropertyValueWithoutDefault("updateDropdownPopupPositionOnScroll");
        if (stored !== undefined) return stored;
        return plugin.wysiwygMode === true;
      },
      set: function (this: SurveyModel, val: boolean): void {
        desc.set.call(this, val);
      }
    });
  }
  public subscribeWysiwygMode(listener: (value: boolean) => void): void {
    this.wysiwygModeListeners.push(listener);
  }
  public unsubscribeWysiwygMode(listener: (value: boolean) => void): void {
    const index = this.wysiwygModeListeners.indexOf(listener);
    if (index > -1) {
      this.wysiwygModeListeners.splice(index, 1);
    }
  }
  // The live Expression question banners: their problem flags follow the survey's structure, and their fields
  // follow the sidebar's state. One of them is in the edit mode at a time.
  private expressionBanners: Set<ExpressionBannerModel> = new Set<ExpressionBannerModel>();
  private editingExpressionBanner: ExpressionBannerModel;

  public get tabControlModel() {
    return this.tabControlModelValue;
  }

  public static iconName = "icon-config";

  private get isSurveySelected(): boolean {
    return this.creator.isElementSelected(<any>this.creator.survey);
  }
  private get isSettingsActive(): boolean {
    return notShortCircuitAnd(this.creator.showSidebar,
      this.isSurveySelected,
      !this.activePageIsPropertyGridPlaceholder,
      this.activePageIsPropertyGrid);
  }
  private get activePageIsPropertyGrid(): boolean {
    return this.creator.sidebar.activePage === this.propertyGridTab.id;
  }
  private get activePageIsPropertyGridPlaceholder(): boolean {
    return this.creator.sidebar.activePage === this.propertyGridPlaceholderPage.id;
  }
  private createSelectedUpdater() {
    return <any>new ComputedUpdater<boolean>(() => {
      return this.isSettingsActive;
    });
  }
  private createVisibleUpdater(additionalConditionFunc?: () => boolean) {
    return <any>new ComputedUpdater<boolean>(() => {
      let additionalCondition = true;
      if (!!additionalConditionFunc) {
        additionalCondition = additionalConditionFunc();
      }
      return this.creator.activeTab === "designer" && additionalCondition;
    });
  }
  private updateTabControl() {
    if (this.showOneCategoryInPropertyGrid) {
      this.creator.sidebar.sideAreaComponentName = "svc-tab-control";
      this.creator.sidebar.sideAreaComponentData = this.tabControlModel;
    } else {
      this.propertyGridViewModel.objectSelectionAction.tooltip = "";
      this.creator.sidebar.sideAreaComponentName = "";
      this.creator.sidebar.sideAreaComponentData = undefined;
    }
  }

  private updateHeaderComponent() {
    if (this.showOneCategoryInPropertyGrid && this.activePageIsPropertyGrid) {
      this.creator.sidebar.header.componentName = "svc-side-bar-property-grid-header";
      this.creator.sidebar.header.componentData = this.propertyGridViewModel.objectSelectionAction;
    } else if (this.showOneCategoryInPropertyGrid && !this.activePageIsPropertyGrid) {
      this.creator.sidebar.header.componentName = "svc-side-bar-header";
      this.creator.sidebar.header.componentData = this.creator.sidebar.header;
    } else {
      this.creator.sidebar.header.componentName = "";
      this.creator.sidebar.header.componentData = undefined;
    }
  }

  private appendPropertyGridSidebarHeaderActions(): void {
    const onlyOnPropertyGridPage = () => this.activePageIsPropertyGrid;
    const actions = this.creator.sidebar.header.toolbar.actions;
    if (!!this.propertyGridViewModel.prevSelectionAction) {
      this.propertyGridViewModel.prevSelectionAction.visible = this.createVisibleUpdater(onlyOnPropertyGridPage);
      actions.push(this.propertyGridViewModel.prevSelectionAction);
    }
    if (!!this.propertyGridViewModel.nextSelectionAction) {
      this.propertyGridViewModel.nextSelectionAction.visible = this.createVisibleUpdater(onlyOnPropertyGridPage);
      actions.push(this.propertyGridViewModel.nextSelectionAction);
    }
    if (!!this.propertyGridViewModel.objectSelectionAction) {
      this.propertyGridViewModel.objectSelectionAction.visible = this.createVisibleUpdater(onlyOnPropertyGridPage);
      actions.push(this.propertyGridViewModel.objectSelectionAction);
    }
  }

  public activateSidebar(showPlaceholder = false) {
    this.updateActivePage(showPlaceholder);
    this.updateTabControl();
  }

  public setSidebarEnabled(value: boolean) {
    this.tabControlModel.expandCollapseAction.enabled = value;
    // a banner's expression can be edited only while the sidebar is enabled
    this.expressionBanners.forEach(banner => banner.updatePermissions());
  }
  public get isSidebarEnabled(): boolean {
    return this.tabControlModel.expandCollapseAction.enabled;
  }
  // internal: ExpressionBannerModel calls them while it lives and when its edit mode starts and ends
  public registerExpressionBanner(banner: ExpressionBannerModel): void {
    this.expressionBanners.add(banner);
  }
  public unregisterExpressionBanner(banner: ExpressionBannerModel): void {
    this.expressionBanners.delete(banner);
    this.endExpressionBannerEdit(banner);
  }
  // one edit at a time: the edit of another banner is committed
  public beginExpressionBannerEdit(banner: ExpressionBannerModel): void {
    const prevBanner = this.editingExpressionBanner;
    if (prevBanner === banner) return;
    // set first: the commit ends the previous edit, and its end leaves this one in place
    this.editingExpressionBanner = banner;
    prevBanner?.commitEditing();
  }
  public endExpressionBannerEdit(banner: ExpressionBannerModel): void {
    if (this.editingExpressionBanner === banner) {
      this.editingExpressionBanner = undefined;
    }
  }

  private updateActivePage(showPlaceholder = true) {
    if (this.showOneCategoryInPropertyGrid) {
      this.setActivePage(this.creator.survey.pageCount || !showPlaceholder ? this.propertyGridTab.id : this.propertyGridPlaceholderPage.id);
    } else {
      this.setPropertyGridIsActivePage();
    }
  }

  private setPropertyGridIsActivePage() {
    this.setActivePage(this.propertyGridTab.id);
  }

  private setActivePage(id: string): void {
    this.creator.sidebar.activePage = id;
    this.updateHeaderComponent();
  }

  public get showOneCategoryInPropertyGrid(): boolean {
    return this._showOneCategoryInPropertyGrid;
  }
  public set showOneCategoryInPropertyGrid(newValue) {
    if (this._showOneCategoryInPropertyGrid !== newValue) {
      this._showOneCategoryInPropertyGrid = newValue;
      this.creator.sidebar.hideSideBarVisibilityControlActions = newValue;
      this.propertyGrid.showOneCategoryInPropertyGrid = newValue;
      this.propertyGrid["setObj"](this.creator.selectedElement);
      if (this.creator.activeTab === "designer") {
        this.updateActivePage();
        this.updateTabControl();
      }
    }
  }

  private syncTheme(theme?: ICreatorTheme) {
    const newTheme = theme || this.themeModel.toJSON();
    this.creator.syncTheme(newTheme, this.themeModel.isLight);
  }
  private updatePredefinedColorChoices() {
    this.themePropertyGridViewModel.survey.getAllQuestions().forEach(question => {
      if (question.name === CreatorThemeModel.varColorUtilitySurface) {
        (question as any).choices = this.themeModel && this.themeModel.isLight ? getPredefinedBackgoundColorsChoices() : [];
      }
      if (question.name === CreatorThemeModel.varColorProjectBrand) {
        (question as any).choices = getPredefinedColorsItemValues(this.themeModel.isLight === false ? "dark" : "light");
      }
    });
  }
  updateThemeSettings() {
    if (this.creator.showCreatorThemeSettings) {
      this.themeModel.loadTheme(this.creator.creatorTheme);
      this.themePropertyGridViewModel.setObject(undefined);
      this.themePropertyGridViewModel.setObject(this.themeModel);
    }
  }
  setTheme() {
    if (this.creator.showCreatorThemeSettings) {
      this.themeModel.setTheme(this.creator.creatorTheme);
    }
  }

  private createSettingsPropertyGridViewModel(id: string, definition: ISurveyPropertyGridDefinition, creator: SurveyCreatorModel) {
    const propertyGrid = new PropertyGridModel(undefined, creator, definition);
    propertyGrid.showOneCategoryInPropertyGrid = true;
    propertyGrid.surveyInstanceCreatedArea = "designer-tab:creator-settings:" + id;
    const propertyGridViewModel = new PropertyGridViewModel(propertyGrid, creator);
    propertyGridViewModel.searchEnabled = false;
    return propertyGridViewModel;
  }

  private createCreatorSettingsPage(creator: SurveyCreatorModel) {
    this.themeModel = new CreatorThemeModel();
    this.themeModel.getRootElement = () => creator?.rootElement;
    this.themePropertyGridViewModel = this.createSettingsPropertyGridViewModel("theme", creatorThemeModelPropertyGridDefinition, creator);
    this.themePropertyGridViewModel.onNewSurveyCreatedCallback = (survey) => {
      this.onThemePropertyGridSurveyCreated(survey);
    };
    const sidebarPageModelElements = [
      { componentName: "svc-property-grid", componentData: { model: this.themePropertyGridViewModel } },
    ];

    if (PredefinedCreatorPresets.length > 0) {
      this.presetModel = new CreatorPresetsModel();
      const presetPropertyGridViewModel = this.createSettingsPropertyGridViewModel("preset", creatorPresetsModelPropertyGridDefinition, creator);
      presetPropertyGridViewModel.onNewSurveyCreatedCallback = (survey) => {
        survey.css.root += " spg-preset-root";
        const presetChooser = survey.getQuestionByName("presetName") as QuestionDropdownModel;
        if (!!presetChooser) {
          presetChooser.placeholder = getLocString("presets.plugin.selectPresetPlaceholder");
          if (presetChooser.choices.length === 0) {
            presetChooser.choices = PredefinedCreatorPresets.map(preset => ({ value: preset, text: getLocString("preset.names." + preset) }));
          }
        }
      };
      presetPropertyGridViewModel.setObject(this.presetModel);
      this.presetModel.onPresetSelected.add((sender, options) => {
        new UIPreset(options.preset.json).apply(creator);
        creator.activePresetName = sender.presetName;
        creator.notify(getLocString("preset.presetApplied"), "info");
        this.openCreatorThemeSettings();
      });
      creator.onPropertyChanged.add((sender, options) => {
        if (options.name === "activePresetName" && !!this.presetModel) {
          this.presetModel.setPresetNameSilent(options.newValue);
        }
      });
      sidebarPageModelElements.unshift(
        { componentName: "svc-property-grid", componentData: { model: presetPropertyGridViewModel } }
      );
    }

    const sidebarPageModel = new ComponentContainerModel();
    sidebarPageModel.elements = sidebarPageModelElements;
    this.settingsPropertyGridTab = this.creator.sidebar.addPage("creatorTheme", "svc-component-container", sidebarPageModel);
    this.settingsPropertyGridTab.locTitleName = "ed.creatorSettingTitle";
    this.settingsPropertyGridTab.activateCallback = () => {
      settingsAction.active = true;
    };
    this.settingsPropertyGridTab.deactivateCallback = () => {
      settingsAction.active = false;
    };
    this.themeModel.onThemeSelected.add((sender, options) => {
      this.syncTheme(options.theme);
      this.themePropertyGridViewModel.survey.editingObj = undefined;
      this.themePropertyGridViewModel.survey.editingObj = sender;
      this.updatePredefinedColorChoices();
      this.creator.onCreatorThemeSelected.fire(this.creator, options);
    });
    this.themeModel.onThemePropertyChanged.add((sender, options) => {
      this.syncTheme();
      this.creator.onCreatorThemePropertyChanged.fire(this.creator, options);
    });

    const settingsAction = new Action({
      id: "theme-settings",
      locTooltipName: "ed.creatorSettingTitle",
      iconName: "gear-24x24",
      iconSize: "auto",
      visible: new ComputedUpdater(() => { return this.creator.showCreatorThemeSettings; }),
      action: () => {
        if (settingsAction.active) {
          this.closeCreatorThemeSettings();
        } else {
          this.openCreatorThemeSettings();
        }
      }
    });
    this.tabControlModel.bottomToolbar.setItems([settingsAction]);
  }
  private onThemePropertyGridSurveyCreated(survey: SurveyModel = null) {
    survey.css.root += " svc-creator-theme-settings";
    survey.onUpdatePanelCssClasses.add((_, options) => {
      options.cssClasses.panel.container += " spg-panel--group";
    });
    const themeChooser = survey.getQuestionByName("themeName") as QuestionDropdownModel;
    if (!!themeChooser) {
      themeChooser.choices = getPredefinedCreatorThemeChoices();
    }
    survey.runExpressions();
    this.updatePredefinedColorChoices();
  }

  constructor(private creator: SurveyCreatorModel) {
    this.tabControlModelValue = new TabControlModel(this.creator.sidebar);
    this.tabControlModel.onTopToolbarItemCreated = (bar) => {
      this.setupPropertyGridTabActions(bar);
    };
    this.propertyGrid = new PropertyGridModel(undefined, creator, creator.getPropertyGridDefinition());
    this.showOneCategoryInPropertyGrid = creator.showOneCategoryInPropertyGrid;
    this.propertyGrid.showOneCategoryInPropertyGrid = this.showOneCategoryInPropertyGrid;
    this.propertyGrid.obj = creator.survey;
    this.propertyGridViewModel = new PropertyGridViewModel(this.propertyGrid, creator);
    this.propertyGridViewModel.onNewSurveyCreatedCallback = () => {
      this.updateTabControlActions();
    };
    this.propertyGridPlaceholderPage = this.creator.sidebar.addPage("propertyGridPlaceholder", "svc-property-grid-placeholder", this.propertyGridViewModel);
    this.propertyGridPlaceholderPage.locTitleName = "ed.surveySettings";

    this.propertyGridTab = this.creator.sidebar.addPage("propertyGrid", "svc-property-grid", this.propertyGridViewModel);
    this.appendPropertyGridSidebarHeaderActions();

    creator.onElementSelected.add((sender, options) => {
      if (this.showOneCategoryInPropertyGrid && this.creator.activeTab === "designer") {
        this.setPropertyGridIsActivePage();
        this.updateTabControlActions();
      }
    });
    this.toolboxTab = this.creator.sidebar.addPage("toolbox", "svc-toolbox", creator);
    this.toolboxTab.locTitleName = "ed.toolbox";

    if (this.creator.showCreatorThemeSettings) {
      this.createCreatorSettingsPage(creator);
    }

    this.designerStateManager = new DesignerStateManager();
    this.designerStateManager.initForSurvey(this.creator.survey);
    this.creator.onSurveyInstanceCreated.add((s, o) => {
      if (o.area == "designer-tab") {
        this.designerStateManager.initForSurvey(o.survey);
      }
    });
    this.creator.onPropertyChanged.add((sender, options) => {
      if (options.name === "toolboxLocation") {
        if (this.toolboxTab.visible && options.newVal !== "sidebar") {
          this.propertyGridTab.visible = true;
        }
        this.toolboxTab.visible = options.newVal === "sidebar";
      }
    });
    this.createActions().forEach(action => creator.toolbar.actions.push(action));

    this.creator.sidebar.registerPropertyChangedHandlers(["activePage"], () => {
      if (this.creator.activeTab === "designer") {
        this.updateHeaderComponent();
      }
    }, "designer-sidebar-active-page-header");

    creator.registerShortcut("delete", {
      affectedTab: "designer",
      hotKey: {
        keyCode: 46,
      },
      macOsHotkey: {
        keyCode: 46,
      },
      execute: () => {
        if (!this.creator.readOnly) {
          this.creator.deleteCurrentElement();
        }
      }
    });
  }

  private updateTabControlActions() {
    if (this.showOneCategoryInPropertyGrid) {
      if (this.tabControlModel.isTopToolbarCreated) {
        this.setupPropertyGridTabActions(this.tabControlModel.topToolbar);
      }
      this.propertyGrid.survey.onCurrentPageChanged.add((sender: SurveyModel, options: CurrentPageChangedEvent) => {
        const pgTabs = this.tabControlModel.topToolbar.actions;
        pgTabs.forEach(action => {
          action.active = action.id === options.newCurrentPage.name;
        });
        this.propertyGridViewModel.objectSelectionAction.title = options.newCurrentPage.title;
      });
      this.propertyGrid.survey.onPageVisibleChanged.add((sender: SurveyModel, options: PageVisibleChangedEvent) => {
        const action = this.tabControlModel.topToolbar.getActionById(options.page.name);
        if (!!action) {
          action.visible = options.page.isVisible;
        }
      });

      this.propertyGridViewModel.objectSelectionAction.title = this.propertyGrid.survey.currentPage?.title;
    }
  }
  private setupPropertyGridTabActions(topToolbar: ActionContainer) {
    const pgTabs = this.getPropertyGridTabActions();
    topToolbar.setItems(pgTabs);
    this.propertyGridTab.activateCallback = () => {
      if (!this.propertyGrid.survey.currentPage) return;

      pgTabs.forEach(action => {
        action.active = action.id === this.propertyGrid.survey.currentPage.name;
      });
    };
    this.propertyGridTab.deactivateCallback = () => {
      pgTabs.forEach(tab => tab.active = false);
    };
  }
  private getPropertyGridTabActions() {
    const pgTabs = [];
    this.propertyGrid.survey.pages.forEach(p => {
      if (p.elements.length === 0) return;

      const action = new Action({
        id: p.name,
        tooltip: p.title,
        iconName: p["iconName"],
        iconSize: "auto",
        active: this.activePageIsPropertyGrid && p.name === this.propertyGrid.survey.currentPage.name,
        visible: p.isVisible,
        action: () => {
          this.creator.sidebar.expandSidebar();
          this.setPropertyGridIsActivePage();
          this.propertyGrid.survey.currentPage = p;
          pgTabs.forEach(i => i.active = false);
          action.active = true;
        }
      });
      pgTabs.push(action);
    });
    return pgTabs;
  }

  public activate(): void {
    this.model = new TabDesignerViewModel(this.creator);
    this.model.wysiwygMode = this.wysiwygMode;
    this.model.surfaceScale = this.creator.survey.widthScale;
    this.creator.sidebar.hideSideBarVisibilityControlActions = this.showOneCategoryInPropertyGrid;
    this.updateActivePage();
    this.updateTabControl();
    this.updateThemeSettings();
    this.creator.focusElement(undefined, true);
  }

  public deactivate(): boolean {
    // A tab switched from code leaves the focus in the banner's editor: no blur commits the edit, and the
    // banner drops its text when it unmounts. It is committed here, before the next tab reads the survey.
    this.editingExpressionBanner?.commitEditing();
    if (this.model) {
      this.model.dispose();
    }
    this.model = undefined;
    this.propertyGridTab.visible = false;
    this.propertyGridPlaceholderPage.visible = false;
    if (!!this.settingsPropertyGridTab)this.settingsPropertyGridTab.visible = false;
    this.toolboxTab.visible = false;
    this.creator.sidebar.hideSideBarVisibilityControlActions = false;
    this.creator.sidebar.sideAreaComponentName = undefined;
    this.creator.sidebar.sideAreaComponentData = undefined;
    this.creator.sidebar.onPropertyChanged.clear();
    this.creator.sidebar.header.reset();
    return true;
  }
  public onDesignerSurveyPropertyChanged(obj: Base, propName: string): void {
    if (!!this.model) {
      this.model.onDesignerSurveyPropertyChanged(obj, propName);
    }
    if (this.expressionBanners.size > 0 && isSurveyStructureChange(obj, propName)) {
      // a question, panel, calculated value, matrix row or column or multiple text item was added, removed or
      // renamed: an expression's names may be known or unknown now. The flags are checked again when a banner renders.
      this.expressionBanners.forEach(banner => banner.resetProblem());
    }
  }
  public update(): void {
    if (!this.model) return;
    this.updateActivePage();
    this.model.initSurvey();
  }
  public createActions() {
    const items: Array<Action> = [];

    const toolboxAction = new Action({
      id: "svd-toolbox",
      iconName: "icon-toolbox",
      iconSize: "auto",
      needSeparator: true,
      action: () => {
        if (!this.creator.showSidebar) {
          this.creator.setShowSidebar(true, true);
        }
        this.setActivePage("toolbox");
      },
      active: <any>new ComputedUpdater<boolean>(() => this.creator.sidebar.activePage === "toolbox"),
      visible: <any>new ComputedUpdater<boolean>(() => {
        return notShortCircuitAnd(this.creator.activeTab === "designer", this.creator.showToolbox, this.creator.toolboxLocation === "sidebar");
      }),
      locTitleName: "ed.toolbox",
      showTitle: false
    });

    this.surveySettingsAction = new Action({
      id: "svd-settings",
      css: "sv-action--svd-settings",
      iconName: "icon-settings",
      iconSize: "auto",
      needSeparator: <any>new ComputedUpdater<boolean>(() => {
        return notShortCircuitAnd(this.creator.toolboxLocation !== "sidebar", !this.creator.isMobileView);
      }),
      action: () => {
        this.selectSurvey();
        if (!this.creator.isMobileView) {
          this.creator.sidebar.executeOnExpand(() => {
            this.creator.propertyGrid.getAllQuestions()[0].focus();
          });
        }
      },
      active: this.createSelectedUpdater(),
      visible: this.createVisibleUpdater(() => {
        return this.creator.removeSidebar !== true;
      }),
      locTitleName: "ed.surveySettings",
      locTooltipName: "ed.surveySettingsTooltip",
      showTitle: false
    });

    this.saveSurveyAction = new Action({
      id: "svd-save",
      iconName: "icon-save",
      iconSize: "auto",
      action: () => this.creator.saveSurveyActionHandler(),
      active: false,
      enabled: false,
      visible: <any>new ComputedUpdater<boolean>(() => {
        return notShortCircuitAnd(this.creator.activeTab === "designer" || this.creator.activeTab === "translation", this.creator.showSaveButton);
      }),
      locTitleName: "ed.saveSurvey",
      locTooltipName: "ed.saveSurveyTooltip",
      showTitle: false
    });

    this.designerAction = new Action({
      id: "svd-designer",
      css: "sv-action--svd-designer",
      iconName: "icon-config",
      iconSize: "auto",
      visible: this.createVisibleUpdater(),
      active: true,
      locTitleName: "ed.designer",
      showTitle: false,
      action: () => { }
    });

    this.previewAction = new Action({
      id: "svd-preview",
      css: "sv-action--svd-preview",
      iconName: "icon-preview",
      iconSize: "auto",
      action: () => {
        this.creator.switchTab(this.creator.showThemeTab ? "theme" : "preview");
      },
      visible: this.createVisibleUpdater(),
      locTitleName: "tabs.preview",
      showTitle: false,
    });

    items.push(this.saveSurveyAction);
    items.push(toolboxAction);
    items.push(this.surveySettingsAction);
    this.creator.onElementSelected.add((sender, options) => {
      this.surveySettingsAction.active = this.isSettingsActive;
    });
    this.creator.onShowSidebarVisibilityChanged.add((sender, options) => {
      this.surveySettingsAction.active = this.isSettingsActive;
    });
    return items;
  }
  public selectSurvey() {
    if (!this.creator.showSidebar) {
      this.creator.setShowSidebar(true, true);
    }
    this.creator.selectElement(this.creator.survey);
    this.setPropertyGridIsActivePage();
  }

  public addFooterActions() {
    this.creator.footerToolbar.actions.push(this.designerAction);
    this.creator.footerToolbar.actions.push(this.previewAction);
    this.creator.footerToolbar.actions.push(this.saveSurveyAction);
    this.creator.footerToolbar.actions.push(this.surveySettingsAction);
  }

  public openCreatorThemeSettings(): void {
    this.creator.sidebar.expandSidebar();
    this.prevActivePage = this.creator.sidebar.activePage;
    this.setActivePage(this.settingsPropertyGridTab.id);
  }

  public closeCreatorThemeSettings(): void {
    this.setActivePage(this.prevActivePage || this.propertyGridTab.id);
  }
}