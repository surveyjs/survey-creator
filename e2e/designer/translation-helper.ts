import type { Locator, Page } from "@playwright/test";
import { expect, setJSON, setCreatorProp, getTabbedMenuItemByText } from "../helper";

// What the e2e, screenshot and a11y specs of the Translation tab share: the fixture, opening the tab,
// the table and dialog locators, the machine-translation handler.

// Two pages, German target: page1 has 1 of 4 strings translated (q1's title), page2 none of 1.
export const twoPagesJson = {
  locale: "de",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", choices: ["Item 1", "Item 2"] }
      ]
    },
    {
      name: "page2",
      elements: [{ type: "text", name: "q4", title: "Question 4" }]
    }
  ]
};

export interface IOpenTranslationOptions {
  mode?: "sideBySide" | "multipleLanguages";
  // The side-by-side views: the two panes, or the table of page groups.
  view?: "form" | "grid";
  orientation?: "horizontal" | "vertical";
  // Set through the tab's model once it is open: a language the survey has no strings for yet.
  targetLocale?: string;
  // The phone size of screenshotTests/mobile-view.spec.ts. The mobile tab bar offers the Designer and
  // the Preview only, so the tab is opened at the current width before the window gets narrow.
  mobile?: boolean;
}
// Loads the JSON and opens the Translation tab: side by side (the form view) unless the options say
// otherwise. Waits for the view to show: the source pane, and the target pane once there is a target
// language; the strings table in the grid view and in the multiple-languages mode. Called again on the
// open tab, these waits pass at once: the tab rebuilds for the new JSON synchronously, in setJSON.
export async function openTranslation(page: Page, json: any = twoPagesJson, options: IOpenTranslationOptions = {}) {
  const mode = options.mode || "sideBySide";
  await setJSON(page, json);
  await setCreatorProp(page, "translationMode", mode);
  if (mode === "sideBySide") {
    await setCreatorProp(page, "translationSideBySideView", options.view || "form");
    if (!!options.orientation) {
      await setCreatorProp(page, "translationFormViewOrientation", options.orientation);
    }
  }
  await getTabbedMenuItemByText(page, "Translation").click();
  if (!!options.targetLocale) {
    await page.evaluate((locale) => { (window as any).creator.getPlugin("translation").model.targetLocale = locale; }, options.targetLocale);
  }
  if (mode === "sideBySide" && options.view !== "grid") {
    await expect(page.locator(".st-side-by-side__source")).toBeVisible();
    if (!!json.locale || !!options.targetLocale) {
      await expect(page.locator(".st-side-by-side__target")).toBeVisible();
    }
  } else {
    await expect(page.locator(".st-strings")).toBeVisible();
  }
  if (options.mobile) {
    await page.setViewportSize({ width: 375, height: 900 });
    await expect.poll(() => page.evaluate(() => (window as any).creator.isMobileView)).toBe(true);
  }
}

// A machine-translation handler: the side panel shows Auto-translate All, and the languages of the
// multiple-languages mode their Auto-translate All action, only with one. By default it never answers.
// With `hold`, it keeps every request in creator.e2eTranslationRequests (gone with the creator on a
// reused page), so a test can check the pending state and answer later (answerTranslationRequest).
// Register it before the tab opens.
export async function setMachineTranslationHandler(page: Page, options: { hold?: boolean } = {}) {
  await page.evaluate((hold) => {
    const creator = (window as any).creator;
    if (!hold) {
      creator.onMachineTranslate.add(() => { });
      return;
    }
    creator.e2eTranslationRequests = [];
    creator.onMachineTranslate.add((_, options) => { creator.e2eTranslationRequests.push(options); });
  }, !!options.hold);
}
export function getTranslationRequests(page: Page): Promise<Array<{ fromLocale: string, toLocale: string, strings: Array<string> }>> {
  return page.evaluate(() => (window as any).creator.e2eTranslationRequests.map(options =>
    ({ fromLocale: options.fromLocale, toLocale: options.toLocale, strings: [].concat(options.strings).sort() })));
}
// Answers a held request: every string comes back with the "de: " prefix.
export async function answerTranslationRequest(page: Page, index: number) {
  await page.evaluate((i: number) => {
    const options = (window as any).creator.e2eTranslationRequests[i];
    options.callback(options.strings.map(s => "de: " + s));
  }, index);
}

// Types a text into an inline string editor (the form view's target pane) and commits it.
export async function typeIntoStringEditor(page: Page, editor: Locator, text: string) {
  await editor.click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type(text);
  await page.keyboard.press("Control+Enter");
}

// The property grid dropdown: the input itself sits under the prefix-icon wrapper, so the
// wrapper is what gets clicked to open the list.
export async function openLocaleDropdown(page: Page, title: string) {
  await page.locator(".sd-dropdown__input").filter({ has: page.getByRole("combobox", { name: title }) }).click();
}

// The strings table (the grid view, the multiple-languages mode and the dialogs).
// A page group: a collapsible panel with the page title and the "{translated}/{total}" count.
export function getGroup(scope: Page | Locator, pageName: string): Locator {
  return scope.locator(".st-translation-group").filter({ has: getPage(scope).locator(".st-panel__title", { hasText: pageName }) });
}
export function getGroupTitle(scope: Page | Locator, pageName: string): Locator {
  return getGroup(scope, pageName).locator(".st-panel__title");
}
// The row of a string, found by the text of its String cell ("Question title", "Choices: Item 1"):
// the first one when several rows match.
export function getStringRow(scope: Page | Locator, stringText: string): Locator {
  return scope.locator("tr").filter({ has: getPage(scope).locator(".st-translation-table__cell--string", { hasText: stringText }) }).first();
}
// The editor of the Source cell or of the Target cell, in a row or in every row of the scope. A
// read-only Source cell (the Untranslated strings dialog) has none.
export function getSourceCell(scope: Locator): Locator {
  return scope.locator(".st-translation-table__cell--source textarea");
}
export function getTargetCell(scope: Locator): Locator {
  return scope.locator(".st-translation-table__cell--target textarea");
}
// The table renders its rows lazily: a row shows a skeleton until it scrolls into the view of its
// scroll container, so the rows below the fold keep theirs. Waits until no skeleton is in view.
export async function waitForTableRows(scope: Page | Locator) {
  await expect.poll(() => scope.locator(".sd-translation-line-skeleton").evaluateAll((skeletons: Array<HTMLElement>) =>
    skeletons.filter(skeleton => {
      let container = skeleton.parentElement;
      while(!!container && !/auto|scroll/.test(getComputedStyle(container).overflowY)) container = container.parentElement;
      const view = !!container ? container.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
      const box = skeleton.getBoundingClientRect();
      return box.height > 0 && box.bottom > view.top && box.top < view.bottom;
    }).length)).toBe(0);
}

// The dialogs.
export function getElementStringsDialog(page: Page): Locator {
  return page.locator(".sv-popup.st-element-strings-dialog");
}
export function getUntranslatedDialog(page: Page): Locator {
  return page.locator(".sv-popup.st-untranslated-strings-dialog");
}
export function getMachineTranslationDialog(page: Page): Locator {
  return page.locator(".sv-popup.st-machine-translation-dialog");
}
// The single Done of a side-by-side dialog: the edits are already applied.
export async function clickDone(dialog: Locator) {
  await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
  await expect(dialog).toHaveCount(0);
}
// The opening animation (a slide up) is over.
export async function waitForDialogShown(dialog: Locator) {
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toHaveClass(/sv-popup--enter/);
}
// A dialog moves the focus to its first input (or to the cell it aims at) 100 ms after it shows,
// and Playwright's fill() types into whatever has the focus when its text arrives. The opening
// animation (0.25 s) ends after that timer: from then on the focus stays where a test puts it.
export async function waitForDialogOpened(dialog: Locator) {
  await waitForDialogShown(dialog);
  await expect(dialog.locator(":focus")).toHaveCount(1);
}
// The open side-by-side dialog (element strings, Untranslated strings) has given its focus: the
// popup has run the timer that focuses its first input (or the cell it aims at), 100 ms after it
// shows. The overlay of the mobile view has no animation that would outlast it. isPositionSet says
// the timer was started, a cleared focusFirstInputTimer (survey-core, private) that it has run.
export async function waitForDialogFocusGiven(page: Page) {
  await expect.poll(() => page.evaluate(() => {
    const model = (window as any).creator.getPlugin("translation").model;
    const host = [model.elementStringsDialog, model.untranslatedStringsDialog].filter(item => !!item && !!item.popup)[0];
    return !!host && host.popup.isPositionSet && host.popup.focusFirstInputTimer === undefined;
  })).toBe(true);
}
// The box of a dialog and the room the overlay leaves for it (inside its padding), measured once the
// opening animation is over.
export async function getDialogGeometry(dialog: Locator) {
  await waitForDialogShown(dialog);
  const overlay = await dialog.evaluate((el: HTMLElement) => {
    const style = getComputedStyle(el);
    return { top: parseFloat(style.paddingTop), height: el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) };
  });
  const box = (await dialog.locator(".sv-popup__container").boundingBox())!;
  return { overlay, box };
}
type DialogGeometry = Awaited<ReturnType<typeof getDialogGeometry>>;
// The full height: the dialog fills the room the overlay leaves.
export function expectFullHeight({ overlay, box }: DialogGeometry) {
  expect(Math.round(box.y)).toBe(Math.round(overlay.top));
  expect(Math.round(box.height)).toBe(Math.round(overlay.height));
}
// Sized by its content: clearly under the room the overlay leaves, and not at its top. A short table
// takes 0.40 of that room in the Untranslated strings dialog and 0.56 in the machine-translation
// dialog (its language bar is taller) at 1920x1080, so a half would be too tight for the latter.
export function expectContentSized({ overlay, box }: DialogGeometry) {
  expect(box.height).toBeLessThan(overlay.height * 0.75);
  expect(box.y).toBeGreaterThan(overlay.top);
}

function getPage(scope: Page | Locator): Page {
  return typeof (scope as Locator).page === "function" ? (scope as Locator).page() : <Page>scope;
}
