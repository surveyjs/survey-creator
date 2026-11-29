import { Base, DomDocumentHelper, PanelModel, Question, SurveyModel } from "survey-core";
import { SurveyCreatorModel } from "../../../creator-base";
import { resolveAddress } from "../tools/addressing";
import { AIAddress } from "../protocol/types";

// PROTO: after an AI write the author sees what changed - the property grid opens the changed properties' categories,
// scrolls to them and flashes them; the Logic tab opens the changed item; the designer flashes the changed elements.
// Nothing is rebuilt: the views keep their state (expanded categories, the open logic item, the scroll position).

export const aiFlashCss = "svc-ai-flash";
const aiHighlightCss = "svc-ai-highlight";
const flashMs = 2600;

function doc(): any {
  const d: any = DomDocumentHelper.getDocument();
  return !!d && !!d.querySelectorAll ? d : undefined;
}
// the views render after the model changes: look for the nodes a few times
function whenRendered(find: () => Array<any>, action: (nodes: Array<any>) => void, attempt: number = 0): void {
  if (!doc()) return;
  setTimeout(() => {
    const nodes = find().filter(n => !!n);
    if (nodes.length > 0 || attempt >= 8) { if (nodes.length > 0) action(nodes); return; }
    whenRendered(find, action, attempt + 1);
  }, attempt === 0 ? 60 : 120);
}
export function flashAINodes(nodes: Array<any>, scroll: boolean = true): void {
  nodes.forEach(n => {
    n.classList.remove(aiFlashCss);
    void n.offsetWidth; // restart the animation
    n.classList.add(aiFlashCss);
    setTimeout(() => n.classList.remove(aiFlashCss), flashMs);
  });
  if (scroll && nodes.length > 0 && typeof nodes[0].scrollIntoView === "function") {
    nodes[0].scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

function designerNodes(obj: Base): Array<any> {
  const d = doc();
  const name: string = !!obj ? (<any>obj).name : "";
  if (!d || !name) return [];
  return Array.prototype.slice.call(d.querySelectorAll("[data-sv-drop-target-survey-element]"))
    .filter((n: any) => n.getAttribute("data-sv-drop-target-survey-element") === name);
}

// The property grid shows the object: its categories with the properties are expanded (others keep their state)
export function revealAIProperties(creator: SurveyCreatorModel, obj: Base, propertyNames: Array<string>, select: boolean = true): void {
  if (!creator || !obj || creator.activeTab !== "designer") return;
  if (select && creator.selectedElement !== obj) creator.selectElement(obj);
  const grid: SurveyModel = creator.propertyGrid;
  const model: any = (<any>creator).designerPropertyGrid;
  if (!grid || !model || model.obj !== obj) return;
  const questions: Array<Question> = (propertyNames || []).map(n => grid.getQuestionByName(n)).filter(q => !!q && q.isVisible);
  if (questions.length === 0) return;
  if (model.showOneCategoryInPropertyGrid && !!questions[0].page && grid.currentPage !== questions[0].page) {
    grid.currentPage = questions[0].page;
  }
  questions.forEach(q => {
    for (let p: any = q.parent; !!p && p.isPanel; p = p.parent) {
      if ((<PanelModel>p).isCollapsed) { p.blockAnimations && p.blockAnimations(); p.expand(false); p.releaseAnimations && p.releaseAnimations(); }
    }
  });
  whenRendered(() => questions.map(q => doc().getElementById((<any>q).renderedId || q.id)), nodes => flashAINodes(nodes));
}

function getLogicUI(creator: SurveyCreatorModel): any {
  if (!creator || creator.activeTab !== "logic") return undefined;
  const plugin: any = creator.getPlugin("logic");
  const logic: any = !!plugin ? plugin.model : undefined;
  return !!logic && !!logic.matrixItems ? logic : undefined;
}
const norm = (s: string) => (s || "").replace(/\s+/g, " ").trim().toLowerCase();
// the condition of the item that is open in the Logic tab (it is opened again after the tab rebuilds)
export function getAILogicOpenExpression(creator: SurveyCreatorModel): string {
  const logic = getLogicUI(creator);
  if (!logic) return undefined;
  const rows: Array<any> = logic.matrixItems.visibleRows;
  const items: Array<any> = logic["visibleItems"] || [];
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].isDetailPanelShowing && !!items[i]) return items[i].expression || undefined;
  }
  return undefined;
}
// The Logic tab: the item with the condition is opened (the others are closed, as a click on the item does)
export function revealAILogicItem(creator: SurveyCreatorModel, expression: string, flash: boolean = true): void {
  const logic = getLogicUI(creator);
  if (!logic) return;
  const items: Array<any> = logic["visibleItems"] || [];
  const index = items.map(i => norm(i.expression)).indexOf(norm(expression));
  const rows: Array<any> = logic.matrixItems.visibleRows;
  const row = index > -1 && index < rows.length ? rows[index] : undefined;
  if (!row) return;
  rows.forEach(r => { if (r !== row) r.hideDetailPanel(); });
  if (!row.isDetailPanelShowing) row.showDetailPanel();
  if (!flash) return;
  whenRendered(() => [!!row.detailPanel ? doc().getElementById(row.detailPanel.renderedId || row.detailPanel.id) : undefined], nodes => {
    // the row above the detail panel is the item's header (its condition text)
    const header = !!nodes[0].closest ? nodes[0].closest("tr") : undefined;
    const prev = !!header ? header.previousElementSibling : undefined;
    flashAINodes(!!prev ? [prev, nodes[0]] : nodes);
  });
}

// hover on a proposal card: the target property is outlined (svc-ai-highlight) while the pointer is on the card
export function highlightAIProperties(creator: SurveyCreatorModel, obj: Base, propertyNames: Array<string>, on: boolean): void {
  const d = doc();
  const grid: SurveyModel = !!creator ? creator.propertyGrid : undefined;
  const model: any = !!creator ? (<any>creator).designerPropertyGrid : undefined;
  if (!d || !grid || !model || model.obj !== obj) return;
  (propertyNames || []).map(n => grid.getQuestionByName(n)).filter(q => !!q).forEach(q => {
    const n = d.getElementById((<any>q).renderedId || q.id);
    if (!n) return;
    if (on) n.classList.add(aiHighlightCss); else n.classList.remove(aiHighlightCss);
  });
}

export interface IAIRevealItem { op: string, address: AIAddress, properties?: Array<string> }
// apply mode (element / survey conversations): the changed elements flash in the designer; the last changed element
// is selected and its changed properties are shown in the property grid
export function revealAIChanges(creator: SurveyCreatorModel, items: Array<IAIRevealItem>, select: boolean = true): void {
  if (!creator || creator.activeTab !== "designer" || !items) return;
  const shown: Array<{ item: IAIRevealItem, r: { obj: Base } }> = [];
  items.filter(i => i.op !== "remove").forEach(i => {
    const r = resolveAddress(creator.survey, i.address);
    if (r.ok) shown.push({ item: i, r: { obj: r.obj } });
  });
  if (shown.length === 0) return;
  const objs: Array<Base> = [];
  shown.forEach(x => { if (objs.indexOf(x.r.obj) < 0) objs.push(x.r.obj); });
  const last = shown[shown.length - 1];
  const focusObj: Base = objs.indexOf(creator.selectedElement) > -1 ? creator.selectedElement : last.r.obj;
  const props: Array<string> = [];
  shown.filter(x => x.r.obj === focusObj).forEach(x => (x.item.properties || []).forEach(p => { if (props.indexOf(p) < 0) props.push(p); }));
  if (select && creator.selectedElement !== focusObj && !(focusObj instanceof SurveyModel && objs.length > 1)) creator.selectElement(focusObj);
  whenRendered(() => {
    const res: Array<any> = [];
    objs.forEach(o => designerNodes(o).forEach(n => res.push(n)));
    return res;
  }, nodes => flashAINodes(nodes, true));
  if (props.length > 0) revealAIProperties(creator, focusObj, props, false);
}
