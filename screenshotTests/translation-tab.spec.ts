import type { Page } from "@playwright/test";
import { test, expect, url, getTabbedMenuItemByText, getBarItemByTitle, setJSON, setCreatorProp, getListItemByText, compareScreenshot, hideContentBehindPopup, showContentBehindPopup, loadCreatorLocales } from "./helper";

const title = "Translation tab Screenshot";

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
  });

  test("strings view", { tag: "@fresh-page" }, async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1440 });
    // the empty cells of the ru column show the creator ru placeholder
    await loadCreatorLocales(page);
    await setJSON(page, {
      showQuestionNumbers: true,
      "logoPosition": "right",
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "text",
              "name": "question1",
              "title": "Question 1"
            },
            {
              "type": "radiogroup",
              "name": "question3",
              "choices": [
                "Item 1",
                "Item 2",
                "Item 3"
              ]
            },
            {
              "type": "checkbox",
              "name": "question2",
              "title": {
                "default": "Question 3",
                "ru": "Вопрос 3" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              },
              "choices": [
                "Item 1",
                "Item 2",
                "Item 3"
              ]
            }
          ]
        }
      ]
    });

    const stringsView = page.locator(".svc-creator-tab__content.svc-translation-tab");

    await getTabbedMenuItemByText(page, "Translation").click();
    await compareScreenshot(page, stringsView, "translation-tab.png");

    await page.setViewportSize({ width: 800, height: 1440 });
    await compareScreenshot(page, stringsView, "translation-tab-small-screen.png");

    await page.setViewportSize({ width: 2560, height: 1440 });
    await page.getByRole("button", { name: "Used Strings Only" }).click();
    await getListItemByText(page, "All Strings").click();
    await compareScreenshot(page, stringsView, "translation-tab-show-all-strings.png", { maxDiffPixels: 50 });
  });

  test("side-by-side: the required mark of a matrix column title", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await setJSON(page, {
      locale: "de",
      elements: [
        {
          type: "matrixdynamic",
          name: "q1",
          rowCount: 1,
          columns: [{ name: "col1", title: { default: "Column 1", de: "Spalte 1" }, isRequired: true }]
        }
      ]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const columnTitle = page.locator(".st-side-by-side__target .sd-table__cell--column-title");
    await expect(columnTitle.locator(".sv-string-editor")).toHaveText("Spalte 1");
    await compareScreenshot(page, columnTitle, "translation-side-by-side-matrix-column-required.png");
  });

  test("tranlation property grid", async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1440 });
    await getTabbedMenuItemByText(page, "Translation").click();
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Català" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Bahasa Indonesia" }).click();
    await compareScreenshot(page, page.locator(".spg-root-modern.st-properties"), "translation-property-grid.png");
  });

  test("tranlation property grid + onMachineTranslate", async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1440 });
    await page.evaluate(() => {
      (window as any).creator.onMachineTranslate.add((sender, options) => { });
    });
    await setJSON(page, {
      showQuestionNumbers: true,
      "logoPosition": "right",
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "text",
              "name": "question1",
              "title": "Question 1"
            },
            {
              "type": "radiogroup",
              "name": "question3",
              "choices": [
                "Item 1",
                "Item 2",
                "Item 3"
              ]
            },
          ]
        }
      ]
    });
    const translationDialog = page.locator(".st-translation-dialog .sv-popup__body-content");
    await getTabbedMenuItemByText(page, "Translation").click();
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Català" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await page.locator("button[title='Auto-translate All']").last().click();
    await compareScreenshot(page, translationDialog, "translation-auto-translate-popup.png");
    await showContentBehindPopup(page);
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(translationDialog.filter({ visible: true })).toHaveCount(0);
    await page.locator("textarea").nth(1).type("translated");
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Dansk" }).click();
    await page.locator("button[title='Auto-translate All']").last().click();
    await compareScreenshot(page, translationDialog, "translation-auto-translate-popup-enabled-dropdown.png");
    await showContentBehindPopup(page);
    await page.setViewportSize({ width: 1000, height: 1440 });
    await hideContentBehindPopup(page);
    await compareScreenshot(page, translationDialog, "translation-auto-translate-popup-medium-screen.png", { maxDiffPixels: 2 });
    await showContentBehindPopup(page);
    await page.setViewportSize({ width: 800, height: 1440 });
    await hideContentBehindPopup(page);
    await compareScreenshot(page, translationDialog, "translation-auto-translate-popup-small-screen.png", { maxDiffPixels: 2 });
    await showContentBehindPopup(page);
  });
});