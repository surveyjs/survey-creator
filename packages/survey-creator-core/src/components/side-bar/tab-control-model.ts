import { Action, ActionContainer, Base, toCssClasses } from "survey-core";
import { SidebarModel } from "./side-bar-model";

export class TabControlModel extends Base {
  public bottomToolbar: ActionContainer = new ActionContainer();
  public expandCollapseAction: Action;
  public onTopToolbarItemCreated: (bar: ActionContainer) => void;

  private updateExpandCollapseAction() {
    this.expandCollapseAction.iconName = this.sidePanel.visible ? "icon-collapse-panel" : "icon-expand-panel";
    this.expandCollapseAction.css = this.sidePanel.visible ? "svd-grid-hide" : "svd-grid-expand";
    this.expandCollapseAction.locTooltipName = this.sidePanel.visible ? "ed.hidePanel" : "ed.showPanel";
  }

  private createToggleAction() {
    this.expandCollapseAction = new Action({
      id: "svd-grid-hide",
      showTitle: false,
      visible: true,
      enabled: true,
      action: () => {
        if (!this.expandCollapseAction.enabled) return;
        if (this.sidePanel.visible) {
          this.sidePanel.collapseSidebar();
          if (!this.sidePanel.flyoutMode) {
            this.sidePanel.collapsedManually = true;
            this.sidePanel.expandedManually = false;
          }
        } else {
          this.sidePanel.expandSidebar();
          if (!this.sidePanel.flyoutMode) {
            this.sidePanel.collapsedManually = false;
            this.sidePanel.expandedManually = false;
          }
        }
      }
    });
  }

  constructor(public sidePanel: SidebarModel) {
    super();
    this.bottomToolbar.elementIdOwner = sidePanel.getElementIdOwner();
    this.createToggleAction();
    this.updateExpandCollapseAction();
    this.sidePanel.registerFunctionOnPropertyValueChanged("_visible", () => {
      this.updateExpandCollapseAction();
    });
  }
  private topToolbarValue: ActionContainer;
  public get isTopToolbarCreated(): boolean {
    return !!this.topToolbarValue;
  }
  public get topToolbar(): ActionContainer {
    if (!this.topToolbarValue) {
      this.topToolbarValue = new ActionContainer();
      this.topToolbarValue.elementIdOwner = this.sidePanel.getElementIdOwner();
      if (!!this.onTopToolbarItemCreated) {
        this.onTopToolbarItemCreated(this.topToolbarValue);
      }
    }
    return this.topToolbarValue;
  }

  public get sideBarClassName(): string {
    return toCssClasses("svc-sidebar-tabs", !this.sidePanel.renderedIsVisible && "svc-sidebar-tabs--collapsed");
  }
}