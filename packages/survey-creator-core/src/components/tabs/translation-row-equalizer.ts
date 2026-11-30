import { DomWindowHelper } from "survey-core";

// The side of a row pair: the source pane's node or the target pane's node.
export const equalizerSourceSide = 0;
export const equalizerTargetSide = 1;

// Keeps the paired rows of the two side-by-side panes the same height. A row is a leaf of the
// rendered surveys (a question root, a survey/page/panel title or description row) and a pair
// is the same row in both panes. Each pair gets `min-height: max(naturalSource, naturalTarget)`
// on both roots, so the panes stay row-aligned however the translated texts differ in length.
//
// The natural height of a row is its border-box height measured while no inline min-height is
// set: the question container is `height: 100%` and would report an imposed height otherwise.
// Every recomputation is therefore one batched pass per animation frame - clear every inline
// min-height, read every natural height, write the maximums back - so it costs one reflow and
// a row that shrank (an edit that removed text, a skeleton replaced by the real row) is picked
// up as well. One ResizeObserver over all paired nodes schedules the pass; without it (jsdom)
// the equalizer is a no-op until `update()` is called explicitly.
//
// The same pass publishes the width of each translate action of the target pane on the header that
// holds the action's title, as --st-title-action-width: the description under the title keeps
// clear of the action column by that much (translation.scss). The widths are written first, since
// a narrower description is a taller row, and the observer watches the actions too, so a state
// change that resizes an action reaches its description.
// For a frameless question inside a panel it also decides whether the action may move out into the
// frame's side padding (--st-title-action-overhang): only when the question ends its line of the row.
// A question that shares its row with the next one ends beside it; once the row wraps in a narrow
// pane, the same question spans the line and ends at the content edge. CSS cannot tell the two apart.
export const titleActionWidthVariable = "--st-title-action-width";
export const titleActionOverhangVariable = "--st-title-action-overhang";
interface ITitleAction {
  action: HTMLElement;
  header: HTMLElement;
  // The element's wrapper in its row, for a frameless question: its line end is checked.
  lineWrapper?: HTMLElement;
}
export class TranslationRowEqualizer {
  private pairs: { [key: string]: Array<HTMLElement> } = {};
  private titleActions: Array<ITitleAction> = [];
  private observer: ResizeObserver;
  private frameHandle: any;
  private isDisposed = false;
  // The measurement of a node's natural height; replaceable by tests that have no layout.
  public measureHeight: (node: HTMLElement) => number = (node: HTMLElement): number => {
    return typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect().height : 0;
  };
  public measureWidth: (node: HTMLElement) => number = (node: HTMLElement): number => {
    return typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect().width : 0;
  };
  public measureRight: (node: HTMLElement) => number = (node: HTMLElement): number => {
    return typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect().right : 0;
  };

  public get isObserving(): boolean {
    return !!this.observer;
  }
  // Registers the node of one side of a pair; the same node again is a no-op, another node
  // replaces the previous one (a re-rendered row).
  public setNode(key: string, side: number, node: HTMLElement): void {
    if (!key || !node || this.isDisposed) return;
    const nodes = this.pairs[key] || (this.pairs[key] = [undefined, undefined]);
    const prev = nodes[side];
    if (prev === node) return;
    if (!!prev)this.releaseNode(prev);
    nodes[side] = node;
    const observer = this.getObserver();
    if (!!observer) observer.observe(node);
    this.scheduleUpdate();
  }
  // Registers a translate action and the header its width is published on, and for a frameless
  // question its wrapper in the row; the same action again is a no-op.
  public setTitleAction(action: HTMLElement, header: HTMLElement, lineWrapper?: HTMLElement): void {
    if (!action || !header || this.isDisposed) return;
    if (this.titleActions.some(item => item.action === action)) return;
    this.titleActions.push({ action: action, header: header, lineWrapper: lineWrapper });
    const observer = this.getObserver();
    if (!!observer) observer.observe(action);
    this.scheduleUpdate();
  }
  public getNode(key: string, side: number): HTMLElement {
    const nodes = this.pairs[key];
    return !!nodes ? nodes[side] : undefined;
  }
  public hasPair(key: string): boolean {
    const nodes = this.pairs[key];
    return !!nodes && !!nodes[0] && !!nodes[1];
  }
  public getPairedKeys(): Array<string> {
    return Object.keys(this.pairs).filter(key => this.hasPair(key));
  }
  public getKeys(): Array<string> {
    return Object.keys(this.pairs);
  }
  // Batches the recomputation into the next animation frame.
  public scheduleUpdate(): void {
    if (this.isDisposed || this.frameHandle !== undefined) return;
    const callback = (): void => {
      this.frameHandle = undefined;
      this.update();
    };
    if (DomWindowHelper.isAvailable() && typeof DomWindowHelper.requestAnimationFrame === "function") {
      this.frameHandle = DomWindowHelper.requestAnimationFrame(callback);
      if (this.frameHandle !== null && this.frameHandle !== undefined) return;
    }
    this.frameHandle = setTimeout(callback, 16);
  }
  // The synchronous recomputation: drops the nodes that left the DOM, then clears, reads and
  // writes in three separate passes so the layout is flushed once.
  public update(): void {
    this.cancelScheduledUpdate();
    if (this.isDisposed) return;
    this.updateTitleActionWidths();
    const keys = Object.keys(this.pairs);
    keys.forEach(key => {
      const nodes = this.pairs[key];
      nodes.forEach((node, index) => {
        if (!!node && node.isConnected === false) {
          this.releaseNode(node);
          nodes[index] = undefined;
        }
      });
      if (!nodes[0] && !nodes[1]) delete this.pairs[key];
    });
    const complete = this.getPairedKeys();
    Object.keys(this.pairs).forEach(key => this.pairs[key].forEach(node => {
      if (!!node) node.style.minHeight = "";
    }));
    const heights = complete.map(key => {
      const nodes = this.pairs[key];
      return Math.max(this.measureHeight(nodes[0]) || 0, this.measureHeight(nodes[1]) || 0);
    });
    complete.forEach((key, index) => {
      const height = heights[index];
      if (!(height > 0)) return;
      this.pairs[key].forEach(node => {
        // The rows are measured border-box, so the min-height has to be one too.
        node.style.boxSizing = "border-box";
        node.style.minHeight = height + "px";
      });
    });
  }
  // Reads every width, then writes them; an action that left the DOM is dropped, and one that is not
  // laid out publishes nothing.
  private updateTitleActionWidths(): void {
    this.titleActions = this.titleActions.filter(item => {
      if (item.action.isConnected !== false) return true;
      this.releaseTitleAction(item);
      return false;
    });
    const widths = this.titleActions.map(item => this.measureWidth(item.action) || 0);
    const insides = this.titleActions.map(item => this.endsInsideItsLine(item.lineWrapper));
    this.titleActions.forEach((item, index) => {
      const width = widths[index];
      if (width > 0) {
        item.header.style.setProperty(titleActionWidthVariable, width + "px");
      } else {
        item.header.style.removeProperty(titleActionWidthVariable);
      }
      if (insides[index]) {
        item.header.style.setProperty(titleActionOverhangVariable, "0px");
      } else {
        item.header.style.removeProperty(titleActionOverhangVariable);
      }
    });
  }
  // The wrapper ends before the right edge of its row: another element follows it on its line.
  private endsInsideItsLine(wrapper: HTMLElement): boolean {
    const row = !!wrapper ? wrapper.parentElement : null;
    if (!row) return false;
    return this.measureRight(row) - this.measureRight(wrapper) >= 1;
  }
  private releaseTitleAction(item: ITitleAction): void {
    item.header.style.removeProperty(titleActionWidthVariable);
    item.header.style.removeProperty(titleActionOverhangVariable);
    if (!!this.observer)this.observer.unobserve(item.action);
  }
  // Drops every pair and restores the natural heights, and the full-width descriptions.
  public clear(): void {
    this.cancelScheduledUpdate();
    Object.keys(this.pairs).forEach(key => this.pairs[key].forEach(node => {
      if (!!node)this.releaseNode(node);
    }));
    this.pairs = {};
    this.titleActions.forEach(item => this.releaseTitleAction(item));
    this.titleActions = [];
  }
  public dispose(): void {
    this.clear();
    if (!!this.observer) {
      this.observer.disconnect();
      this.observer = undefined;
    }
    this.isDisposed = true;
  }
  private releaseNode(node: HTMLElement): void {
    node.style.minHeight = "";
    node.style.boxSizing = "";
    if (!!this.observer)this.observer.unobserve(node);
  }
  private cancelScheduledUpdate(): void {
    if (this.frameHandle === undefined) return;
    const win = DomWindowHelper.getWindow();
    if (!!win && typeof win.cancelAnimationFrame === "function") {
      win.cancelAnimationFrame(this.frameHandle);
    }
    clearTimeout(this.frameHandle);
    this.frameHandle = undefined;
  }
  private getObserver(): ResizeObserver {
    if (this.observer !== undefined || this.isDisposed) return this.observer;
    const ctor: any = typeof ResizeObserver !== "undefined" ? ResizeObserver : undefined;
    // null - checked once, the environment has no ResizeObserver (jsdom): nothing observes the
    // rows, and the recomputation runs only when it is requested explicitly.
    this.observer = !!ctor ? new ctor(() => this.scheduleUpdate()) : null;
    return this.observer;
  }
}
