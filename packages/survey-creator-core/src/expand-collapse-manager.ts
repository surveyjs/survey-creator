import { CreatorBase } from "./creator-base";
import { SurveyElementAdornerBase } from "./components/survey-element-adorner-base";
import { Base, PageModel, PanelModel, Question, SurveyElement } from "survey-core";
import { ElementGetExpandCollapseStateEventReason } from "./creator-events-api";

export interface IExpandCollapseChoice {
  expandCollapse(val: boolean): void;
}

interface SurveyElementsTree {
  children: Array<SurveyElementsTreeNode>;
}
interface SurveyElementsTreeNode extends SurveyElementsTree {
  element: SurveyElement;
}
interface IExpandCollapseContext {
  value: boolean;
  reason: ElementGetExpandCollapseStateEventReason;
  lockQuestions: boolean;
}

export class ExpandCollapseManager {
  private _lockQuestions: boolean = false;
  private expandChoicesStates: { [index: number]: Array<IExpandCollapseChoice> } = {};
  constructor(private creator: CreatorBase) {
  }

  public expandCollapseElements(reason: ElementGetExpandCollapseStateEventReason, isCollapsed: boolean, elements: SurveyElement[] = null) {
    this.updateCollapsed(elements || this.getCollapsableElements(), isCollapsed, reason);
  }
  public clearExpandChoicesStates() {
    this.expandChoicesStates = {};
  }
  public setChoicesState(item: Base, isExpanded: boolean, adorner: IExpandCollapseChoice) {
    const id = item.uniqueId;
    if (isExpanded) {
      let adorners = this.expandChoicesStates[id];
      if (!adorners) {
        adorners = [];
        this.expandChoicesStates[id] = adorners;
      }
      if (adorner) {
        adorners.push(adorner);
      }
    } else {
      delete this.expandChoicesStates[id];
    }
  }
  public isChoiceExpanded(item: Base): boolean {
    return !!this.expandChoicesStates[item.uniqueId];
  }
  private collapsedChoices: Array<Base>;
  public expandChoices() {
    if (Array.isArray(this.collapsedChoices)) {
      this.expandCollapseChoices(this.collapsedChoices, true);
    }
    this.collapsedChoices = null;
  }
  public collapseChoices(items: Array<Base>) {
    this.collapsedChoices = items;
    this.expandCollapseChoices(items, false);
  }
  public clearChoicesState(items: Array<Base>) {
    items.forEach(item => {
      const adorners = this.expandChoicesStates[item.uniqueId];
      if (Array.isArray(adorners)) {
        adorners.forEach(adorner => adorner.expandCollapse(false));
      }
      delete this.expandChoicesStates[item.uniqueId];
    });
  }
  public disposeChoice(item: Base, adorner: IExpandCollapseChoice) {
    const id = item.uniqueId;
    const adorners = this.expandChoicesStates[id];
    if (Array.isArray(adorners)) {
      const index = adorners.indexOf(adorner);
      if (index !== -1) {
        adorners.splice(index, 1);
      }
      if (adorners.length === 0) {
        delete this.expandChoicesStates[id];
      }
    }
  }
  private expandCollapseChoices(items: Array<Base>, isExpanded: boolean) {
    items.forEach(item => {
      const adorners = this.expandChoicesStates[item.uniqueId];
      if (Array.isArray(adorners)) {
        adorners.forEach(adorner => {
          adorner.expandCollapse(isExpanded);
        });
      }
    });
  }

  public get questionsLocked() {
    return this._lockQuestions;
  }
  public lockQuestions(locked: boolean) {
    this._lockQuestions = locked;
  }
  private getCollapsableElements() {
    return (this.creator.survey.pages as SurveyElement[])
      .concat(this.creator.survey.getAllPanels() as unknown as SurveyElement[])
      .concat(this.creator.survey.getAllQuestions() as SurveyElement[]);
  }
  private traverseNodeChildren(tree: SurveyElementsTree, func: (node: SurveyElementsTreeNode) => void) {
    for (const child of tree.children) {
      func(child);
    }
  }
  private traverseNodeTree(node: SurveyElementsTreeNode, func: (node: SurveyElementsTreeNode) => void) {
    func(node);
    this.traverseNodeChildren(node, (node) => this.traverseNodeTree(node, func));
  }
  private getExpandCollapseInfo(element: SurveyElement, context: IExpandCollapseContext): {
    adorner: SurveyElementAdornerBase,
    newState: boolean,
    allow: boolean,
  } {
    const adorner = SurveyElementAdornerBase.GetAdorner(element);
    if (element.isQuestion && context.lockQuestions) return { adorner, newState: undefined, allow: false };
    const newState = this.creator.getElementExpandCollapseState(element as Question | PageModel | PanelModel, context.reason, context.value);
    this.creator.designerStateManager?.setElementCollapsed(element, newState);
    return { newState, adorner, allow: !!adorner && adorner.allowExpandCollapse && newState !== adorner.collapsed };
  }
  private updateCollapsedNodeSync(node: SurveyElementsTreeNode, context: IExpandCollapseContext) {
    const { adorner, allow, newState } = this.getExpandCollapseInfo(node.element, context);
    if (allow) {
      adorner.runWithoutAnimations(() => { adorner.collapsed = newState; });
    }
  }
  private updateDescendantsSync(node: SurveyElementsTreeNode, context: IExpandCollapseContext) {
    this.traverseNodeChildren(node, (child) => {
      this.traverseNodeTree(child, (descendant) => this.updateCollapsedNodeSync(descendant, context));
    });
  }
  private getDescendantAdorners(node: SurveyElementsTreeNode): Array<SurveyElementAdornerBase> {
    const adorners: Array<SurveyElementAdornerBase> = [];
    this.traverseNodeChildren(node, (child) => {
      this.traverseNodeTree(child, (descendant) => {
        const adorner = SurveyElementAdornerBase.GetAdorner<SurveyElementAdornerBase>(descendant.element);
        if (adorner) adorners.push(adorner);
      });
    });
    return adorners;
  }
  private updateDescendantsAfterParentCollapse(adorner: SurveyElementAdornerBase, node: SurveyElementsTreeNode, context: IExpandCollapseContext) {
    const descendants = this.getDescendantAdorners(node);
    descendants.forEach(descendant => descendant.blockRenderedCollapsed());
    this.updateDescendantsSync(node, context);
    adorner.onNextRenderedCollapsedUpdate(() => {
      descendants.forEach(descendant => descendant.runWithoutAnimations(() => descendant.releaseRenderedCollapsed()));
    });
  }
  private isCollapsing(adorner: SurveyElementAdornerBase): boolean {
    return !!adorner && adorner.collapsed === true && !adorner.renderedCollapsed;
  }
  private updateCollapsedNode(node: SurveyElementsTreeNode, context: IExpandCollapseContext) {
    const { adorner, allow, newState } = this.getExpandCollapseInfo(node.element, context);
    if (allow) {
      if (newState) {
        this.updateDescendantsAfterParentCollapse(adorner, node, context);
      } else {
        this.updateDescendantsSync(node, context);
      }
      adorner.collapsed = newState;
    } else if (newState === true && this.isCollapsing(adorner)) {
      this.updateDescendantsAfterParentCollapse(adorner, node, context);
    } else {
      this.traverseNodeChildren(node, (child) => { this.updateCollapsedNode(child, context); });
    }
  }

  private createTree(elements: SurveyElement[]): SurveyElementsTree {
    const root: SurveyElementsTree = { children: [] };
    const nodes = new Map<SurveyElement, SurveyElementsTreeNode>();
    for (const element of elements) {
      nodes.set(element, { element, children: [] });
    }
    nodes.forEach((node, element) => {
      let parentNode: SurveyElementsTree = root;
      let parent = element.parent as unknown as SurveyElement;
      while(parent) {
        const found = nodes.get(parent);
        if (found) {
          parentNode = found;
          break;
        }
        parent = parent.parent as unknown as SurveyElement;
      }
      parentNode.children.push(node);
    });
    return root;
  }

  private updateCollapsed(elements: SurveyElement[], value: boolean, reason: ElementGetExpandCollapseStateEventReason) {
    const context: IExpandCollapseContext = { value, reason, lockQuestions: this._lockQuestions };
    const tree = this.createTree(elements);
    this.traverseNodeChildren(tree, (node) => { this.updateCollapsedNode(node, context); });
  }
}
