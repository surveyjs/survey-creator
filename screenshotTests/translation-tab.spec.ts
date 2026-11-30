import type { Page } from "@playwright/test";
import { test, expect, url, getTabbedMenuItemByText, getBarItemByTitle, setJSON, setCreatorProp, getListItemByText, compareScreenshot, hideContentBehindPopup, showContentBehindPopup, loadCreatorLocales } from "./helper";

const title = "Translation tab Screenshot";

// Side-by-side mode, Italian target: a panel with a two-line description, a question in it with a
// two-line description, and a nested panel with a question of its own.
const description = "Skip this section if you use our product for personal projects and do not need any invoices.";
const sideBySideJSON = {
  locale: "it",
  pages: [{
    name: "page1",
    elements: [{
      type: "panel", name: "company", title: { default: "Company details", it: "Dettagli dell'azienda" }, description,
      elements: [
        {
          type: "radiogroup", name: "industry", title: { default: "Industry", it: "Settore" },
          description: { default: description, it: "Salta questa sezione se usi il nostro prodotto per progetti personali e non ti servono fatture." },
          choices: [{ value: "it", text: { default: "Information technology", it: "Tecnologia dell'informazione" } }, "Healthcare"]
        },
        {
          type: "panel", name: "billing", title: "Billing",
          elements: [{ type: "text", name: "vat", title: { default: "VAT number", it: "Partita IVA" } }]
        }
      ]
    }]
  }]
};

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

  test("side by side: the target language dropdown with a selected language", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await setJSON(page, sideBySideJSON);
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    await page.locator(".sd-dropdown__input").filter({ has: page.getByRole("combobox", { name: "Target language" }) }).click();
    const list = page.locator(".sv-popup.svc-translation-locale-popup .sv-popup__container").filter({ visible: true });
    await expect(list.locator(".sd-selectlist__item--selected")).toBeVisible();
    // The pointer would hover an item.
    await page.mouse.move(0, 0);
    await compareScreenshot(page, list, "translation-side-by-side-target-language-dropdown.png");
  });

  test("side by side: a panel with nested questions and two-line descriptions", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1600 });
    await setJSON(page, sideBySideJSON);
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const panel = page.locator(".st-side-by-side__target .sd-panel").first();
    await expect(panel.locator(".svc-translation-state")).toHaveCount(4);
    await panel.scrollIntoViewIfNeeded();
    await compareScreenshot(page, panel, "translation-side-by-side-panel-nested.png");
  });

  test("side by side: the grid view of a single page has no group header", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await setJSON(page, {
      locale: "fr",
      title: { default: "Help Us Improve Your Experience", fr: "Aidez-nous à améliorer votre expérience" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
      description: "Tell us what works well and what we could do better.",
      pages: [{
        name: "page1",
        elements: [
          { type: "rating", name: "nps-score", title: { default: "How likely are you to recommend us to a friend?", fr: "Quelle est la probabilité que vous nous recommandiez ?" } }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
          { type: "comment", name: "improvements-required", title: "What can we do to make your experience more satisfying?" }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await setCreatorProp(page, "translationSideBySideView", "grid");
    await getTabbedMenuItemByText(page, "Translation").click();
    const table = page.locator(".st-translation-table").filter({ visible: true });
    await expect(table.locator(".st-translation-group--single")).toBeVisible();
    await page.mouse.move(0, 0);
    await compareScreenshot(page, table, "translation-side-by-side-grid-single-page.png");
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