import { SurveyElement, SurveyModel } from "survey-core";
import { SurveyHelper } from "../../survey-helper";

class ElementState {
  collapsed: boolean = false;
}

interface ElementStateMap {
  [key: string]: ElementState;
}

export class DesignerStateManager {
  // By the element while it lives, and by its key for the element that a new survey creates from the same JSON
  private states: WeakMap<SurveyElement, ElementState> = new WeakMap();
  private elementState: ElementStateMap = {};
  private pageState: ElementStateMap = {};
  private getStateMapForElement(element: SurveyElement) {
    return (element && element.isPage) ? this.pageState : this.elementState;
  }
  // A name is unique in its name scope only
  private getElementKey(element: SurveyElement): string {
    const names = [element.name];
    for (let scope = SurveyHelper.getNameScope(element); !!scope; scope = SurveyHelper.getNameScope(scope)) {
      names.unshift(scope.name);
    }
    return names.length > 1 ? JSON.stringify(names) : element.name;
  }
  private setElementState(element: SurveyElement, state: ElementState): ElementState {
    this.states.set(element, state);
    this.getStateMapForElement(element)[this.getElementKey(element)] = state;
    return state;
  }

  private onQuestionAddedHandler = (sender, opts): void => {
    this.createElementState(opts.question, this.isSuspended);
  };
  private onPageAddedHandler = (sender, opts): void => {
    this.createElementState(opts.page, this.isSuspended);
  };
  private onPanelAddedHandler = (sender, opts): void => {
    this.createElementState(opts.panel, this.isSuspended);
  };
  initForSurvey(survey: SurveyModel) {
    survey.onQuestionAdded.add(this.onQuestionAddedHandler);
    survey.onPageAdded.add(this.onPageAddedHandler);
    survey.onPanelAdded.add(this.onPanelAddedHandler);
  }

  initForElement(element: SurveyElement): void {
    if (!element) return;
    element.registerFunctionOnPropertyValueChanged(
      "name",
      () => { this.setElementState(element, new ElementState()); },
      "designerStateManager"
    );
  }
  getElementCollapsed(element: SurveyElement): boolean {
    return this.getElementState(element).collapsed;
  }
  setElementCollapsed(element: SurveyElement, isCollapsed: boolean): void {
    if (this.isSuspended) return;
    this.getElementState(element).collapsed = isCollapsed;
  }
  private getElementState(element: SurveyElement): ElementState {
    return this.createElementState(element, true);
  }
  private createElementState(element: SurveyElement, checkIfExists: boolean): ElementState {
    if (checkIfExists) {
      const ownState = element.isDisposed ? undefined : this.states.get(element);
      const state = ownState || this.getStateMapForElement(element)[this.getElementKey(element)];
      if (state) return this.setElementState(element, state);
    }
    const res = this.setElementState(element, new ElementState());
    if (this.onInitElementStateCallback) {
      this.onInitElementStateCallback(element, res);
    }
    return res;
  }
  public onInitElementStateCallback: (element: SurveyElement, state: ElementState) => void;
  private _suspendCounter = 0;
  public suspend() {
    this._suspendCounter++;
  }
  public release() {
    this._suspendCounter--;
  }
  public get isSuspended() {
    return this._suspendCounter > 0;
  }
}
