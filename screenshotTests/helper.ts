import { Locator, Page } from "playwright/test";
import { test, expect } from "../e2e/helper";

export * from "../e2e/helper";

// Frozen toolbox question types for visual tests. A newly added type stays out of these
// screenshots until it is added here, so existing etalons keep matching.
const screenshotQuestionTypes = [
  "radiogroup", "rating", "slider", "checkbox", "dropdown", "tagbox", "boolean", "file", "imagepicker", "ranking",
  "text", "comment", "multipletext",
  "panel", "paneldynamic",
  "matrix", "matrixdropdown", "matrixdynamic",
  "html", "expression", "image", "signaturepad", "filter"
];

export async function useScreenshotQuestionTypes(page: Page): Promise<void> {
  await page.waitForFunction(() => typeof window["updateCreatorModel"] === "function");
  await page.evaluate((questionTypes) => {
    window["updateCreatorModel"]({
      expandCollapseButtonVisibility: "never",
      showLogicTab: true,
      showTranslationTab: true,
      questionTypes
    }, {});
    const creator = window["creator"];
    creator.tabResponsivenessMode = "menu";
    creator.animationEnabled = false;
    creator.showOneCategoryInPropertyGrid = false;
    creator.allowZoom = false;
  }, screenshotQuestionTypes);
  await page.waitForFunction((questionTypes: string[]) => {
    const items = window["creator"]?.toolbox?.items;
    if (!items || items.length !== questionTypes.length) return false;
    const names = items.map((item: { name: string }) => item.name);
    return questionTypes.every((name) => names.indexOf(name) !== -1);
  }, screenshotQuestionTypes);
}

export const setOptions = async (page, options) => {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((options) => {
    (window as any).creator.setOptions(options);
  }, options);
};

// export const handleShiftEnter = ClientFunction((selector: string) => {
//   document.querySelector(selector).addEventListener("keypress", function (e: any) {
//     if (e.charCode === 13 && e.shiftKey) {
//       var editorEl = document.querySelector(selector) as any;
//       var selection = window.getSelection() as any;
//       var range = document.createRange();

//       editorEl.innerHTML += "<div><br/></div>";

//       range.setStart(editorEl, editorEl.childNodes.length);
//       range.setEnd(editorEl, editorEl.childNodes.length);

//       selection.removeAllRanges();
//       selection.addRange(range);
//     }
//   });
// });

// export const SingleInputToolboxItem = Selector("[aria-label='Single-Line Input']");
// export const RatingToolboxItem = Selector("[aria-label='Rating Scale']");

export const creatorTabDesignerName = "Designer";
export const creatorTabPreviewName = "Preview";
export const creatorTabLogicName = "Logic";
export const creatorTabTranslationName = "Translation";
export const creatorTabThemeName = "Themes";
export const generalGroupName = "General";
export const logicGroupName = "Conditions";
export const inputMaskSettingsGroupName = "Input Mask Settings";

// export const creatorContentSelector = Selector(".svc-creator__content-holder");

export const expandButtonSelector = (page) => page.getByRole("button", { name: "Show Panel" });
export const collapseButtonSelector = (page) => page.getByRole("button", { name: "Hide Panel" });
export const surveySettingsButtonSelector = (page) => page.getByRole("button", { name: "Survey settings" });
export const themeSettingsButtonSelector = (page) => page.getByRole("button", { name: "Theme settings" });
// export const propertyGridSelector = Selector(".svc-side-bar__container");
// export const objectSelectorButton = Selector(".svc-side-bar__container-header .sv-action--object-selector .sd-action");
// export const selectedObjectTextSelector = ".svc-side-bar__container-header .sv-action--object-selector .sv-action-bar-item__title";

// export const questions = Selector(".svc-question__content");
// export const questionToolbarActions = Selector(".svc-question__content--selected .svc-question__content-actions").find(".sv-action");
// export const unselectedQuestionToolbarActions = Selector(".svc-question__content-actions").find(".sv-action");

// export const pageNavigator = Selector(".svc-page-navigator__selector");
// export const toolbox = Selector(".svc-toolbox");
// export const toolboxItems = Selector(".svc-toolbox__tool");
// export const toolboxItemIcons = Selector(".svc-toolbox__tool .svc-toolbox__item-container");
// export const toolboxItemTitles = Selector(".svc-toolbox__tool .svc-toolbox__item > .svc-toolbox__item-title");

// export const logicAddNewRuleButton = Selector(".svc-logic-tab__content-action").withText("Add New Rule");
// export const logicQuestionSelector = Selector(".svc-logic-operator.svc-logic-operator--question");
// export const logicOperatorSelector = Selector(".svc-logic-operator.svc-logic-operator--operator:not(.sl-paneldynamic__add-btn)");
// export const logicActionSelector = Selector(".svc-logic-operator--action");
// export const logicQuestionValueSelector = Selector(".svc-logic-question-value");
// export const logicDropdownValueSelector = Selector(".sd-input.sd-dropdown .sd-dropdown__value");
// export const logicOperatorConjuction = Selector(".svc-logic-operator.svc-logic-operator--conjunction");
// export const logicActionTriggerEditorElement = Selector(".svc-logic_trigger-editor");
// export const logicActionTriggerQuestionsElement = Selector(".svc-logic_trigger-questions");
// export const logicDetailButtonElement = Selector(".sl-table__detail-button");
// export const tableRulesSelector = Selector(".sl-table tbody .sl-table__row:not(.st-table__row--detail)");

export function getTabbedMenuItemByText(page: Page, text: "Designer" | "Preview" | "Logic" | "Translation" | "JSON Editor" | "Embed Survey" | "Miner Logik" | "Themes"): Locator {
  return page.locator(".svc-tabbed-menu-item-container .svc-tabbed-menu-item__text").getByText(text).or(page.locator(".svc-tabbed-menu-item-container").filter({ has: page.locator("title").getByText(text) }));
}
export function getSelectOptionByText(page, text: string) {
  return page.locator("option").withExactText(text);
}
export function getBarItemByText(page, text) {
  return page.locator(".sv-action-bar-item").getByText(text);
}
export function getPropertyGridCategory(page, categoryName) {
  return page.locator(".spg-panel__title span").getByText(categoryName);
}

export function getBarItemByTitle(page, text: string) {
  return page.locator(".sd-action-bar-item[title=\"" + text + "\"]");
}
export function getListItemByText(page, text) {
  return page.locator(".sv-popup__content .sd-menu-list .sd-menu-item").getByText(text);
}
export function getSurveyListItemByText(page, text) {
  return page.locator(".sv-popup__content .sd-menu-item").getByText(text);
}
export function getAddNewQuestionButton(page: Page): Locator {
  return page.locator(".svc-page__footer .svc-add-new-question-action .svc-surface-btn > .svc-surface-btn__title-button").getByText("Add Question");
}

export function getToolboxItemByText(page, text) {
  return page.locator(".svc-toolbox__item-title").getByText(text, { exact: true });
}
export function getToolboxItemByAriaLabel(page, text) {
  return page.locator(".svc-toolbox__item").withAttribute("aria-label").getByText(text);
}
export function getSubToolboxItemByText(page, text) {
  return page.locator(".svc-toolbox__item-subtype").getByText(text, { exact: true });
}
export async function addQuestionByAddQuestionButton(page: Page, text: string) {
  await page.locator(".svc-page__footer .svc-add-new-question-action .svc-surface-btn .svc-surface-btn__selector .sd-action").click();
  await page.locator(".sd-menu-item span").getByText(text, { exact: true }).filter({ visible: true }).click();
}

export async function changeToolboxLocation(page: Page, newVal: string) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].toolboxLocation = newVal;
  }, newVal);
  // The creator tab carries this class only while the toolbox is on the right
  const toolboxRight = page.locator(".svc-creator__toolbox--right");
  if (newVal === "right") {
    await expect(toolboxRight.first()).toBeVisible();
  } else {
    await expect(toolboxRight).toHaveCount(0);
  }
  if (newVal === "sidebar") {
    await expect(page.locator(".svc-creator-tab .svc-toolbox")).toHaveCount(0);
  }
}

export async function setDirRTL(page) {
  await page.evaluate(() => {
    document.body.setAttribute("dir", "rtl");
  });
}

export async function setShowToolbox(page, newVal: boolean) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].showToolbox = newVal;
  }, newVal);
}
export async function setShowSidebar(page, newVal: boolean) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].showSidebar = newVal;
  }, newVal);
}
export async function setShowAddQuestionButton(page, newVal: boolean) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].showAddQuestionButton = newVal;
  }, newVal);
}

// click() scrolls its target into view and clicks within one frame, but the browser delivers the scroll
// event on the next frame. A popup opened by that click receives the event and closes as if the user scrolled.
export async function clickAfterScrollIntoView(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  await target.page().evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
  await target.click();
}

export async function setExpandCollapseButtonVisibility(page, newVal: string) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].expandCollapseButtonVisibility = newVal;
  }, newVal);
}
export async function setAllowZoom(page, newVal: boolean) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].allowZoom = newVal;
  }, newVal);
}

export async function setIsCompact(page, newVal: boolean) {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate((newVal) => {
    window["creator"].toolbox.isCompact = newVal;
  }, newVal);
}

// export const patchDragDropToDisableDrop = ClientFunction(() => {
//   window["creator"].dragDropSurveyElements.drop = () => { };
//   window["creator"].dragDropChoices.drop = () => { };
//   window["creator"].dragDropSurveyElements.domAdapter.drop = () => { };
//   window["creator"].dragDropChoices.domAdapter.drop = () => { };
// });

// export function getDropdownValue(selector: string | Selector = ".sd-input.sd-dropdown") {
//   return Selector(selector).find(".sv-string-viewer").textContent;
// }

export async function resetHoverToCreator(page: Page, offsetX: number = 0, offsetY: number = 0): Promise<void> {
  await page.locator("#survey-creator").hover({ position: { x: offsetX, y: offsetY }, force: true });
}

export const hideAllAdornerActions = async (page) => {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate(() => {
    (<any>window).creator.onElementAllowOperations.add((_, options) => {
      Object.keys(options).forEach(key => {
        if (key !== "allowDragging" && key !== "allowDrag" && key !== "allowEdit") {
          options[key] = false;
        }
      });
    });
  });
};

export async function resetFocusToBody(page: Page): Promise<void> {
  await page.waitForFunction(() => !!window["creator"]);
  await page.evaluate(() => {
    const rootNode = (window as any).creator.rootElement.getRootNode();
    if (!!rootNode.activeElement) {
      rootNode.activeElement.blur();
    }
    document.body.focus();
  });
}

// Waits until the bounding box of the element matched by `selector` stays the same
// for several consecutive animation frames - i.e. the smooth scrollIntoView is finished.
export function waitForScrollEnd(page: Page, selector: string) {
  return test.step(`waitForScrollEnd ${selector}`, () => page.waitForFunction((sel) => {
    const root: ParentNode = (window as any).creator?.rootElement?.getRootNode?.() ?? document;
    const el = root.querySelector(sel);
    if (!el) return false;
    const top = el.getBoundingClientRect().top;
    const w = window as any;
    const state = w.__waitForScrollEndState || (w.__waitForScrollEndState = {});
    const stable = state.prevTop === top ? (state.frames || 0) + 1 : 0;
    state.prevTop = top;
    state.frames = stable;
    if (stable >= 3) {
      delete w.__waitForScrollEndState;
      return true;
    }
    return false;
  }, selector), { box: true });
}