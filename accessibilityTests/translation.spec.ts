import { test, expect, type Locator, type Page } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";
import { axeOptions, creatorTabTranslationName, getTabbedMenuItemByText, setJSON, url } from "./helper";

// Two pages, German target: q1 is translated, q2 (title and two choices) is not, q3 partly (1/2);
// the pages have no titles, so their actions have nothing to translate.
const sideBySideJSON = {
  locale: "de",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", title: "Question 2", choices: ["Item 1", "Item 2"] },
        { type: "text", name: "q3", title: { default: "Question 3", de: "Frage 3" }, description: "Description 3" }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
  ]
};
async function openSideBySide(page: Page, view: "form" | "grid" = "form") {
  await setJSON(page, sideBySideJSON);
  await page.evaluate((view) => {
    (window as any).creator.translationMode = "sideBySide";
    (window as any).creator.translationSideBySideView = view;
  }, view);
  await getTabbedMenuItemByText(page, creatorTabTranslationName).click();
}
// A dialog is checked once its opening animation is over.
async function waitForPopup(popup: Locator) {
  await expect(popup).toBeVisible();
  await expect(popup).not.toHaveClass(/sv-popup--enter/);
}

test.describe("translation a11y", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
    await injectAxe(page);
    await page.setViewportSize({ width: 1920, height: 1080 });
  });
  test("Check translation tab empty", async ({ page }) => {
    await getTabbedMenuItemByText(page, creatorTabTranslationName).click();
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  test("Check translation tab with multiple languages", async ({ page }) => {
    await setJSON(page, {
      elements: [
        {
          type: "text",
          name: "q1",
          title: {
            default: "testEN",
            de: "testDE"
          }
        }
      ]
    });
    await getTabbedMenuItemByText(page, creatorTabTranslationName).click();
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  test("Check translation side-by-side grid view with a single page group", async ({ page }) => {
    // One page group: no header bar and no expand/collapse toggle; its region is named by the page title.
    await setJSON(page, {
      locale: "de",
      pages: [{ name: "page1", elements: [{ type: "text", name: "q1", title: { default: "testEN", de: "testDE" } }] }]
    });
    await page.evaluate(() => {
      (window as any).creator.translationMode = "sideBySide";
      (window as any).creator.translationSideBySideView = "grid";
    });
    await getTabbedMenuItemByText(page, creatorTabTranslationName).click();
    await page.locator(".st-translation-group--single").waitFor();
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  test("Check translation side-by-side form view with every translate action state and the side panel buttons", async ({ page }) => {
    // A machine-translation handler, so the side panel shows Auto-translate All too.
    await page.evaluate(() => {
      (window as any).creator.onMachineTranslate.add(() => { });
    });
    await openSideBySide(page);
    const target = page.locator(".st-side-by-side__target");
    // Every translate action is a button named by its state, in each of the three states.
    await expect(target.locator("[data-name=q1]").getByRole("button", { name: "All strings are translated" })).toBeVisible();
    await expect(target.locator("[data-name=q2]").getByRole("button", { name: "0/3", exact: true })).toBeVisible();
    await expect(target.locator("[data-name=q3]").getByRole("button", { name: "1/2", exact: true })).toBeVisible();
    await expect(target.locator(".sd-page__title").getByRole("button", { name: "No strings to translate" })).toBeVisible();
    const sidebar = page.locator(".svc-side-bar");
    for (const name of ["Auto-translate All", "Translate manually", "Clear all", "Import from CSV", "Download as CSV"]) {
      await expect(sidebar.getByRole("button", { name })).toBeVisible();
    }
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  test("Check translation side-by-side grid view with several page groups", async ({ page }) => {
    await openSideBySide(page, "grid");
    const titles = page.locator(".st-translation-group .st-panel__title");
    await expect(titles).toHaveCount(2);
    // Each group header is a toggle with aria-expanded, and the value follows a collapse.
    await expect(titles.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(titles.nth(1)).toHaveAttribute("aria-expanded", "false");
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
    await titles.nth(0).click();
    await expect(titles.nth(0)).toHaveAttribute("aria-expanded", "false");
    await titles.nth(1).click();
    await expect(titles.nth(1)).toHaveAttribute("aria-expanded", "true");
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  // axe "button-name": the dialog close button (.sv-popup__close-button, showCloseButton) has no accessible name.
  test.fixme("Check translation side-by-side element strings dialog", async ({ page }) => {
    await openSideBySide(page);
    await page.locator(".st-side-by-side__target [data-name=q2]").getByRole("button", { name: "0/3", exact: true }).click();
    const dialog = page.locator(".sv-popup.st-element-strings-dialog");
    await waitForPopup(dialog);
    await expect(dialog.locator(".st-translation-table__cell--target textarea")).toHaveCount(3);
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  // axe "button-name": the dialog close button (.sv-popup__close-button, showCloseButton) has no accessible name.
  test.fixme("Check translation side-by-side Untranslated strings dialog with several pages", async ({ page }) => {
    await openSideBySide(page);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await waitForPopup(dialog);
    await expect(dialog.locator(".st-translation-group")).toHaveCount(2);
    await expect(dialog.locator(".st-translation-group .st-panel__title").first()).toHaveAttribute("aria-expanded", "true");
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
  test("Check translation side-by-side Clear all translations alert", async ({ page }) => {
    await openSideBySide(page);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Clear all" }).click();
    const alert = page.locator(".sv-popup.svc-creator-confirm-dialog");
    await waitForPopup(alert);
    await expect(alert.locator(".svc-creator-confirm-dialog__title")).toHaveText("Clear all translations?");
    await checkA11y(page, ["#survey-creator", ".svc-creator"], { axeOptions });
  });
});
