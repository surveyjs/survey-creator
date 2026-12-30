// Presence state shape + the DOM anchor codec shared by the capture and
// overlay parts of the presence plugin. The wire envelope (clientId, name,
// color) is added by the collaboration server; the server treats the state as
// opaque, so THIS file is the source of truth for what's inside.
//
// Every DOM selector presence relies on is centralized here: if the Creator
// ever renames an attribute, this is the only file to fix.

// What kind of DOM node a cursor anchor points at:
//  - "el"     designer question/panel adorner  [data-sv-drop-target-survey-element=n]
//  - "page"   designer page adorner            [data-sv-drop-target-survey-page=n]
//  - "pg"     property-grid field              .svc-side-bar [data-name=n]
//  - "q"      inner-survey question of a tab   #scrollableDiv-{tab} [data-name=n]
//  - "tabbar" a tab strip item                 #tab-{n}
//  - "surface" the designer canvas content     #scrollableDiv-{tab} .svc-tab-designer_content
//  - "root"   the tab's scroll container       #scrollableDiv-{tab}
//  - "rule"   a Logic-tab rule's summary row   n = logicRuleKey; resolved
//             through the Logic-tab model, not a selector (see logic-rules.ts)
export type AnchorScope = "el" | "page" | "pg" | "q" | "tabbar" | "surface" | "root" | "rule";

export interface IAnchorRef {
  s: AnchorScope;
  n?: string;
  // "el" anchors only: the names of the elements around the element, see `getOwnerNames`.
  path?: Array<string>;
}

// The peer's keyboard focus - at most one per participant (the caret is
// singular; the type encodes that invariant), discriminated by the UI area
// it lives in:
//  - "pg"   a property-grid field. The grid flavor derives from `tab`
//           ("theme" -> the theme grid, anything else -> the main grid);
//           the main grid always shows the SELECTED object, so the target
//           object is the one in `sel`.
//  - "edit" an inline string editor on the designer surface (question/page/
//           survey title or description, a choice text, ...), addressed by
//           its owner plus the editor's document-order index inside it -
//           see `encodeEditFocus`/`resolveEditFocus`.
//  - "tr"   a Translations-tab cell (a comment textarea in the strings
//           table); `loc`+`p` are the portable identity, `m` is the sender's
//           matrix name kept as the same-view fast path.
export type IPresenceFocus =
  | {
    area: "pg",
    // Question name in the grid survey == property name.
    prop: string,
  }
  | {
    area: "edit",
    // Owner kind: an element adorner, a page adorner, or the survey header.
    scope: "el" | "page" | "survey",
    // Element/page name for el/page scopes; "" for the survey scope.
    name: string,
    // The "el" scope only: the names of the elements around the element, see `getOwnerNames`.
    path?: Array<string>,
    // Index of the `.svc-string-editor` within the owner (document order).
    idx: number,
  }
  | {
    area: "tr",
    // Sender's stringsSurvey matrix name - fast path when both peers see the same table.
    m: string,
    // Column name: the locale code, or "default" for the default locale.
    l: string,
    // Locator of the owning element (TranslationItem.context); null when not encodable.
    loc: string | null,
    // Property name (TranslationItem.name), e.g. "title".
    p: string,
  };

// The local participant's ephemeral state as captured by `PresenceCapture`.
// Identity (name/color) is NOT part of the state - the transport layer is
// expected to attach it to the envelope (the collaboration server stamps
// `clientId`, `name` and `color` onto every relayed peer entry).
//
// Protocol invariant: everything below describes what the peer does NOW on
// `tab`. A tab switch resets every channel atomically in one update (and
// re-announces the selection when the designer returns), so receivers never
// see a channel that outlived its tab.
export interface IPresenceState {
  // creator.activeTab (viewType): designer|preview|theme|json|logic|translation.
  // Receivers compare it with their own activeTab to gate cursors. The DOM
  // container key (activeTabId) is deliberately NOT sent: after a same-view
  // check the peer's anchors resolve inside the receiver's own active tab
  // container, so each side uses its local activeTabId.
  tab: string;
  // Selected element, or null when nothing is selected. Shared only while
  // the sender is on the designer tab (cleared on leave, re-announced from
  // the model on return) - the ring receivers draw is always a ring the
  // sender is really looking at.
  sel: null | {
    // JournalLocator JSON pointer; "" = the survey itself.
    loc: string,
    // element.name; null for objects without a name. Only older receivers look
    // the element up by it: a name is not unique, `loc` is.
    name: string | null,
  };
  // The Logic-tab rule the sender has open in its editor (an existing rule -
  // a rule being created is nobody else's business), as `logicRuleKey`; null
  // otherwise. Shared only on the Logic tab, like `sel` on the designer.
  // Optional for wire compatibility - readers must treat absence as null.
  rule?: string | null;
  // The sender holds its `sel` (designer) or `rule` (Logic tab) as an editing
  // lock: peers treat that question or panel (with its content), or that
  // rule, as read-only. Viewers select a held element / open a held rule too,
  // which is why `sel`/`rule` alone cannot tell the holder apart. Always false
  // without a lockable `sel` or a `rule`; resets atomically with them. See
  // `ElementLockGuard` and `LogicLockGuard`. Optional for wire compatibility
  // with older senders - readers must treat absence as false.
  lock?: boolean;
  // Keyboard focus, or null - see `IPresenceFocus`.
  focus: null | IPresenceFocus;
  // Sticky Translations-tab locale: the last locale column whose cell the
  // user focused. Unlike `focus` it survives the cell blur and stays while
  // the user remains on the Translations tab; it resets atomically with the
  // tab switch, like every other channel. "default" = the default locale
  // (same encoding as the "tr" focus `l`). Optional for wire compatibility
  // with older senders - readers must treat absence as null.
  trLoc?: string | null;
  // Mouse cursor, or null when the mouse left the creator. Always captured on
  // the active tab, so `tab` above is the view the cursor belongs to. Carries
  // no change stamp: the sender dedupes identical consecutive cursors, so
  // receivers treat changed content as a move (see the overlay's idle fade).
  cur: null | {
    a: IAnchorRef,
    // Position inside the anchor's border box, fractions 0..1. Omitted for
    // "surface" anchors when the px offsets below were computed; kept as the
    // fallback for the rare capture where the canvas block had no size.
    x?: number,
    y?: number,
    // "surface" anchors only: SIGNED offsets from the survey canvas block's
    // top-left corner (see `getCanvasElement`) in zoom-normalized px - the
    // on-screen distance divided by the sender's `survey.widthScale / 100`.
    // May be negative or exceed `w`/`h` when the cursor hovers the gutters
    // around the canvas. Integers. Receivers prefer these over the x/y
    // fractions (see `mapOffset`).
    px?: number,
    py?: number,
    // Zoom-normalized size of the sender's canvas block, integer px.
    w?: number,
    h?: number,
  };
}

// What the transport feeds into `CollaborationPlugin.upsertPeer`/`setPeers`.
// No color: every surface derives it from `clientId` (presenceColorSlot).
export interface IPresencePeerEntry {
  clientId: string;
  // Display name, stamped by the server from the connection URL.
  name: string;
  state: IPresenceState;
}

// A remote participant as stored in the roster. The name comes from the server
// envelope; liveness is the server's job, so the roster keeps nothing beyond
// what the transport delivered.
export type IPresencePeer = IPresencePeerEntry;

// ---------------------------------------------------------------------------
// Centralized selectors

// data-sv-drop-target-survey-element values that are drag&drop ghosts, not elements.
const GHOST_ELEMENT_NAMES = new Set(["sv-drag-drop-ghost-survey-element-name", "newGhostPage"]);

const cssEsc = (s: string): string =>
  typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : s.replace(/["\\]/g, "\\$&");

// The adorner of an element (and the wrapper of a page) holds the element's name in it.
export const ELEMENT_NAME_ATTRIBUTE = "data-sv-drop-target-survey-element";

export const PRESENCE_SELECTORS = {
  element: (name: string): string => `[${ELEMENT_NAME_ATTRIBUTE}="${cssEsc(name)}"]`,
  page: (name: string): string => `[data-sv-drop-target-survey-page="${cssEsc(name)}"]`,
  sidebar: ".svc-side-bar",
  sidebarPanel: ".svc-side-bar__container",
  // Sidebar modes whose panel floats OVER the tab content (z-index 1000).
  sidebarOverlaying: ".svc-side-bar--flyout, .svc-side-bar--mobile",
  toolbox: ".svc-toolbox",
  designerSurface: ".svc-tab-designer",
  designerSurfaceContent: ".svc-tab-designer_content",
  designerCanvasBlock: ".svc-designer-surface",
  dataName: (name: string): string => `[data-name="${cssEsc(name)}"]`,
  pgQuestionContent: ".spg-question__content",
  pgBooleanRow: "spg-question--boolean",
  pgCheckbox: ".sd-checkbox__decorator",
  stringEditor: ".svc-string-editor",
  // Translations strings-table locale cell (td) - one per locale column.
  // Data cells only: the side-by-side grid's string tables carry a header row in their first row.
  translationCell: ".st-table__cell:not(.st-table__cell--row-text):not(.st-table__cell--header)",
  designerHeader: ".svc-designer-header",
  tabItem: (tabId: string): string => `#${cssEsc(`tab-${tabId}`)}`,
  tabContent: (tabId: string): string => `#${cssEsc(`scrollableDiv-${tabId}`)}`,
  tabbedMenu: ".svc-tabbed-menu"
};

// ---------------------------------------------------------------------------
// Anchor codec - encode on the capturing side, resolve on the rendering side.
// Both sides must agree, which is why they live in one file.

// The panel of a choice has a generated name, see QuestionSelectBase in
// survey-core. Every client generates its own one, so it is never shared: the
// question of the choice stands for the panel.
const isChoicePanelName = (name: string): boolean => /^choicePanel_\w*\d+$/.test(name);
// The nearest node of an element, the node itself included, whose name all clients know.
function getElementNode(node: Element | null | undefined): Element | null {
  const selector = `[${ELEMENT_NAME_ATTRIBUTE}]`;
  let res = node?.closest(selector);
  while(!!res && isChoicePanelName(res.getAttribute(ELEMENT_NAME_ATTRIBUTE) ?? "")) res = res.parentElement?.closest(selector);
  return res ?? null;
}
// The names of the elements around an element's node, the page goes first. An
// element name is unique only inside its Dynamic Panel or matrix, so a node is
// identified by its name together with these ones.
function getOwnerNames(node: Element): Array<string> {
  const res: Array<string> = [];
  for (let owner = getElementNode(node.parentElement); !!owner; owner = getElementNode(owner.parentElement)) {
    const name = owner.getAttribute(ELEMENT_NAME_ATTRIBUTE);
    if (!!name) res.unshift(name);
  }
  return res;
}
// The node of the element with the name and the owner names. There is no
// fallback to another node with the name: the element may be not rendered here
// (a collapsed panel, lazy rendering). Senders that do not share the owner
// names (older clients) get the first node with the name.
function findElementNode(name: string, path: Array<string> | undefined, root: ParentNode): Element | null {
  const nodes = Array.from(root.querySelectorAll(PRESENCE_SELECTORS.element(name)));
  if (!Array.isArray(path)) return nodes[0] ?? null;
  const key = JSON.stringify(path);
  return nodes.filter(node => JSON.stringify(getOwnerNames(node)) === key)[0] ?? null;
}

// Encode the most specific stable anchor for a point over `target`.
// `activeTabId` scopes the "q"/"root" fallbacks to the current tab.
export function encodeAnchor(target: Element, activeTabId: string): { a: IAnchorRef, el: Element } | null {
  const el = getElementNode(target);
  if (el) {
    const n = el.getAttribute("data-sv-drop-target-survey-element") ?? "";
    if (n && !GHOST_ELEMENT_NAMES.has(n)) return { a: { s: "el", n, path: getOwnerNames(el) }, el };
  }
  const page = target.closest("[data-sv-drop-target-survey-page]");
  if (page) {
    const n = page.getAttribute("data-sv-drop-target-survey-page") ?? "";
    if (n && !GHOST_ELEMENT_NAMES.has(n)) return { a: { s: "page", n }, el: page };
  }
  const named = target.closest("[data-name]");
  if (named) {
    const n = named.getAttribute("data-name") ?? "";
    if (n) {
      if (named.closest(PRESENCE_SELECTORS.sidebar)) return { a: { s: "pg", n }, el: named };
      if (named.closest(PRESENCE_SELECTORS.tabContent(activeTabId))) return { a: { s: "q", n }, el: named };
    }
  }
  const tabItem = target.closest('[id^="tab-"]');
  if (tabItem && (tabItem.getAttribute("role") === "tab" || tabItem.classList.contains("svc-tabbed-menu-item"))) {
    return { a: { s: "tabbar", n: tabItem.id.slice("tab-".length) }, el: tabItem };
  }
  // The designer canvas, not the whole tab container: the container also holds
  // the toolbox, whose width differs between peers (expanded vs compact), so
  // fractions relative to it would not line up. Fractions are taken from the
  // SCROLLED content box, not the visible scroll viewport - the viewport's
  // rect depends on the peer's window size and scroll position, while the
  // content lays out the same survey the same way on every peer.
  const surface = target.closest(PRESENCE_SELECTORS.designerSurface);
  if (surface && surface.closest(PRESENCE_SELECTORS.tabContent(activeTabId))) {
    const content = surface.querySelector(PRESENCE_SELECTORS.designerSurfaceContent);
    return { a: { s: "surface" }, el: content ?? surface };
  }
  const container = target.closest(PRESENCE_SELECTORS.tabContent(activeTabId));
  if (container) return { a: { s: "root" }, el: container };
  return null;
}

// Encode the focused inline string editor for a node inside one; null when
// `target` is not inside a designer string editor. The editor is addressed by
// its owner (the innermost element adorner, a page adorner, or the survey
// header) plus its document-order index among the owner's editors - the
// designer DOM is generated from the same survey model on every client, so
// the index is stable across peers.
export function encodeEditFocus(target: Element): Extract<IPresenceFocus, { area: "edit" }> | null {
  const editor = target.closest(PRESENCE_SELECTORS.stringEditor);
  if (!editor) return null;
  let scope: "el" | "page" | "survey" = "el";
  let owner = getElementNode(editor);
  let name = owner?.getAttribute("data-sv-drop-target-survey-element") ?? "";
  if (!owner) {
    scope = "page";
    owner = editor.closest("[data-sv-drop-target-survey-page]");
    name = owner?.getAttribute("data-sv-drop-target-survey-page") ?? "";
  }
  if (!owner) {
    scope = "survey";
    owner = editor.closest(PRESENCE_SELECTORS.designerHeader);
    name = "";
  }
  if (!owner) return null;
  if (scope !== "survey" && (!name || GHOST_ELEMENT_NAMES.has(name))) return null;
  const editors = owner.querySelectorAll(PRESENCE_SELECTORS.stringEditor);
  for (let i = 0; i < editors.length; i++) {
    if (editors[i] !== editor) continue;
    if (scope !== "el") return { area: "edit", scope, name, idx: i };
    return { area: "edit", scope, name, path: getOwnerNames(owner), idx: i };
  }
  return null;
}

// Resolve an edit-focus anchor back to its `.svc-string-editor` node.
export function resolveEditFocus(edit: Extract<IPresenceFocus, { area: "edit" }>, root: ParentNode): Element | null {
  const owner = edit.scope === "el" ? findElementNode(edit.name, edit.path, root)
    : edit.scope === "page" ? root.querySelector(PRESENCE_SELECTORS.page(edit.name))
      : root.querySelector(PRESENCE_SELECTORS.designerHeader);
  if (!owner) return null;
  const editors = owner.querySelectorAll(PRESENCE_SELECTORS.stringEditor);
  return edit.idx >= 0 && edit.idx < editors.length ? editors[edit.idx] : null;
}

// Resolve an anchor back to a DOM node; null when it doesn't exist (yet).
// `root` is the node to search under (normally the document).
export function resolveAnchor(a: IAnchorRef, tabId: string, root: ParentNode): Element | null {
  const container = root.querySelector(PRESENCE_SELECTORS.tabContent(tabId));
  const scoped = (sel: string): Element | null => container ? container.querySelector(sel) : null;
  switch(a.s) {
    case "el": return a.n && container ? findElementNode(a.n, a.path, container) : null;
    case "page": return a.n ? scoped(PRESENCE_SELECTORS.page(a.n)) : null;
    case "pg": return a.n
      ? root.querySelector(`${PRESENCE_SELECTORS.sidebar} ${PRESENCE_SELECTORS.dataName(a.n)}`)
      : null;
    case "q": return a.n ? scoped(PRESENCE_SELECTORS.dataName(a.n)) : null;
    case "tabbar": return a.n ? root.querySelector(PRESENCE_SELECTORS.tabItem(a.n)) : null;
    case "surface": return scoped(PRESENCE_SELECTORS.designerSurfaceContent) ?? scoped(PRESENCE_SELECTORS.designerSurface);
    case "root": return container;
    // Needs the Logic-tab model: the overlay resolves it (resolveLogicRuleRow).
    case "rule": return null;
    default: return null;
  }
}

// The survey canvas block inside the designer content box: the node that
// wraps the survey header and the page adorners. Unlike the content box it
// honors the survey's width (`maxWidth = survey.renderedWidth`) and centers
// via `margin: auto`, so it lays out identically on every peer whenever the
// survey width is fixed - which makes it the reference corner for the
// px-offset cursor encoding. Falls back to `content` itself (placeholder
// mode, or markup this codec doesn't recognize).
export function getCanvasElement(content: Element): Element {
  const block = content.querySelector(PRESENCE_SELECTORS.designerCanvasBlock);
  if (block) return block;
  // Structural fallbacks in case the class ever changes: the block is the
  // node wrapping the survey header / the page adorners.
  const header = content.querySelector(PRESENCE_SELECTORS.designerHeader);
  if (header && header.parentElement && header.parentElement !== content) return header.parentElement;
  const page = content.querySelector("[data-sv-drop-target-survey-page]");
  if (page && page.parentElement && page.parentElement !== content) return page.parentElement;
  return content;
}

// Width of the near-edge zones treated as fixed-offset layout: covers the
// canvas paddings and the header title indent on the left, and the per-element
// action buttons on the right.
const EDGE_PX = 120;

// Map a zoom-normalized offset captured inside a sender box of size `ws` onto
// a receiver box of size `wr` (one axis; used for both). Equal boxes (fixed
// survey width, equal windows) pass px through untouched - exact mapping.
// Differing boxes (responsive survey width) preserve px distance from the
// nearest edge, where layout sits at fixed offsets, and interpolate
// proportionally across the stretchy middle; the piecewise branches agree at
// the zone borders, so the mapped cursor never jumps. Signed offsets (the
// gutters around the canvas) keep their distance beyond the box edges.
//
// Known limitation: RTL locales are right-anchored, so the left zone there is
// as approximate as the right one is in LTR - no worse than the fraction
// mapping this replaces.
export function mapOffset(d: number, ws: number, wr: number): number {
  if (ws === wr) return d;
  if (d < 0) return d;
  if (d > ws) return wr + (d - ws);
  const edge = Math.min(EDGE_PX, ws / 2, wr / 2);
  if (d <= edge) return d;
  if (ws - d <= edge) return wr - (ws - d);
  return edge + (d - edge) * (wr - 2 * edge) / (ws - 2 * edge);
}

// ---------------------------------------------------------------------------
// Small display helpers

// A participant who is doing nothing observable. Used as the capture's initial
// value and as what a collaboration plugin with presence switched off reports.
export function emptyPresenceState(): IPresenceState {
  return { tab: "", sel: null, rule: null, lock: false, focus: null, trLoc: null, cur: null };
}

// The theme's user-color slots a participant may get - slots of the
// --sjs2-color-utility-user-{bg,fg-on,border}-color-N token family.
// Deliberately NOT 0..9: two of the ten theme slots are unusable for a peer.
//  - 0 is the neutral "unknown peer" gray (see PRESENCE_UNKNOWN_COLOR).
//  - 5 (yellow) is the only slot the theme pairs with a DARK foreground. The
//    overlay's name badge and cursor pill draw white text unconditionally, so
//    a peer on slot 5 would be illegible there.
export const PRESENCE_COLOR_SLOTS: ReadonlyArray<number> = [1, 2, 3, 4, 6, 7, 8, 9];

// The literal the overlay paints with when the theme's token cannot be read
// (the creator is not mounted yet): slot 0's gray.
export const PRESENCE_UNKNOWN_COLOR = "#808080";

const USER_COLOR_TOKEN = "--sjs2-color-utility-user-bg-color-";

// The theme's user-color slot for a participant.
//
// Derived on every client from the clientId - the relay assigns no colors.
// The derivation is deterministic, so every client independently arrives at
// the SAME slot for the same peer and every surface (avatar chips, rings,
// badges, cursors) paints it alike; no agreement protocol is needed. Two peers
// may share a slot - with eight of them that is the price of not asking the
// server. A reconnect is a new clientId, hence possibly a new color.
export function presenceColorSlot(clientId: string): number {
  const id = typeof clientId === "string" ? clientId : "";
  // FNV-1a, 32-bit. Math.imul keeps the multiply from losing precision.
  let hash = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    hash = Math.imul(hash ^ id.charCodeAt(i), 0x01000193);
  }
  return PRESENCE_COLOR_SLOTS[(hash >>> 0) % PRESENCE_COLOR_SLOTS.length];
}

// The literal color of a slot as the live theme renders it, read from the
// computed style of the creator's theme root. For surfaces outside that root
// (the overlay layer on <body>), where a var() reference would not resolve.
// A custom property's computed value is already var()-substituted; an
// unreadable one falls back to PRESENCE_UNKNOWN_COLOR.
export function presenceSlotColor(themeStyle: CSSStyleDeclaration | null | undefined, slot: number): string {
  const value = themeStyle ? themeStyle.getPropertyValue(USER_COLOR_TOKEN + slot).trim() : "";
  return !!value && value.indexOf("var(") < 0 ? value : PRESENCE_UNKNOWN_COLOR;
}

// The avatar circle: the base shape plus the theme's user-color slot. Shared by
// every place that shows a participant as an avatar - the collab-bar chip and
// roster marker, the Logic-tab rule holder.
export function presenceAvatarCss(colorIndex: number): string {
  return "svc-collab-bar__avatar svc-collab-bar__avatar--color-" + colorIndex;
}

export function presenceInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
