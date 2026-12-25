import type { Locator, Page } from "@playwright/test";
import { test, expect, url, getTabbedMenuItemByText, getListItemByText, compareScreenshot, hideContentBehindPopup, showContentBehindPopup, loadCreatorLocales, resetFocusToBody } from "./helper";
import {
  openTranslation, setMachineTranslationHandler, openLocaleDropdown, getStringRow, getTargetCell, waitForTableRows,
  getElementStringsDialog, getUntranslatedDialog, clickDone, waitForDialogOpened, waitForDialogFocusGiven,
  getDialogGeometry, expectFullHeight, expectContentSized
} from "../e2e/designer/translation-helper";

const title = "Translation tab Screenshot";

// Side-by-side mode, French target, one page: the survey header and q1 are translated, q2 (title and
// description) is not, q3 is partly translated (3/4, "Performance" muted). The page has no title, so
// its action has nothing to translate.
const formViewJSON = {
  locale: "fr",
  title: { default: "Help Us Improve Your Experience", fr: "Aidez-nous à améliorer votre expérience" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  description: { default: "Tell us what works well and what we could do better.", fr: "Dites-nous ce qui fonctionne bien et ce que nous pourrions améliorer." }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  pages: [{
    name: "page1",
    elements: [
      { type: "text", name: "q1", title: { default: "How did we disappoint you?", fr: "En quoi vous avons-nous déçu ?" } }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
      { type: "text", name: "q2", title: "What can we do to make your experience more satisfying?", description: "Tell us what we could change or improve." },
      {
        type: "checkbox", name: "q3", title: { default: "Which features do you value the most?", fr: "Quelles fonctionnalités appréciez-vous le plus ?" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
        choices: [
          { value: "stability", text: { default: "Stability", fr: "Stabilité" } }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
          "Performance",
          { value: "ui", text: { default: "User interface", fr: "Interface utilisateur" } }
        ]
      }
    ]
  }]
};
// Two pages, German target: page1 has 1 of 4 strings translated, page2 none of 1. The helper's
// twoPagesJson, except that q2 has a title of its own (the baselines show it).
const twoPagesTitledJSON = {
  locale: "de",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", title: "Question 2", choices: ["Item 1", "Item 2"] }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
  ]
};

// Off the page, so the pointer hovers nothing: (0, 0) is on the Designer tab, which has a hover style.
async function movePointerAway(page: Page) {
  await page.mouse.move(-1, -1);
}
// A dialog is ready for a screenshot when its opening animation (a slide up) is over and nothing in it
// has the focus, so no focus ring shows. The popup focuses its first input (or the cell it aims at)
// 100 ms after it shows, and the element strings dialog focuses its first untranslated cell itself
// before that; nothing moves the focus after the popup's timer. So once the timer has run, the focus
// is taken away. The pointer goes away as well, so it hovers nothing.
async function waitForDialog(page: Page, dialog: Locator) {
  await waitForDialogOpened(dialog);
  await waitForDialogFocusGiven(page);
  await resetFocusToBody(page);
  await expect(dialog.locator(":focus")).toHaveCount(0);
  await movePointerAway(page);
}
// The alert moves the focus to its first footer button 100 ms after it shows (before that the focus is
// on Clear all, outside the alert). It adds the opening animation class one frame after it shows, so the
// focus, not the class, says the timer is over; then the focus is taken away.
async function waitForAlert(page: Page, alert: Locator) {
  await expect(alert).toBeVisible();
  await expect(alert.locator(":focus")).toHaveCount(1);
  await expect(alert).not.toHaveClass(/sv-popup--enter/);
  await resetFocusToBody(page);
  await movePointerAway(page);
}
async function closeDialog(page: Page, dialog: Locator) {
  await showContentBehindPopup(page);
  await clickDone(dialog);
}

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
    await loadCreatorLocales(page);
    await openTranslation(page, {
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
    }, { mode: "multipleLanguages" });
    // The empty cells of the ru column show the source text, muted.
    const stringsView = page.locator(".svc-creator-tab__content.svc-translation-tab");
    await waitForTableRows(stringsView);
    await compareScreenshot(page, stringsView, "translation-tab.png");

    await page.setViewportSize({ width: 800, height: 1440 });
    await waitForTableRows(stringsView);
    await compareScreenshot(page, stringsView, "translation-tab-small-screen.png");

    await page.setViewportSize({ width: 2560, height: 1440 });
    await page.getByRole("button", { name: "Used Strings Only" }).click();
    await getListItemByText(page, "All Strings").click();
    await waitForTableRows(stringsView);
    await compareScreenshot(page, stringsView, "translation-tab-show-all-strings.png", { maxDiffPixels: 50 });
  });

  test("side by side: the required mark of a matrix column title", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await openTranslation(page, {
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
    const columnTitle = page.locator(".st-side-by-side__target .sd-table__cell--column-title");
    await expect(columnTitle.locator(".sv-string-editor")).toHaveText("Spalte 1");
    await compareScreenshot(page, columnTitle, "translation-side-by-side-matrix-column-required.png");
  });

  test("side by side: the target language dropdown with a selected language", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, sideBySideJSON);
    await openLocaleDropdown(page, "Target language");
    const list = page.locator(".sv-popup.svc-translation-locale-popup .sv-popup__container").filter({ visible: true });
    await expect(list.locator(".sd-selectlist__item--selected")).toBeVisible();
    // The pointer would hover an item.
    await movePointerAway(page);
    await compareScreenshot(page, list, "translation-side-by-side-target-language-dropdown.png");
  });

  test("side by side: a panel with nested questions and two-line descriptions", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1600 });
    await openTranslation(page, sideBySideJSON);
    const panel = page.locator(".st-side-by-side__target .sd-panel").first();
    await expect(panel.locator(".svc-translation-state")).toHaveCount(4);
    await panel.scrollIntoViewIfNeeded();
    await compareScreenshot(page, panel, "translation-side-by-side-panel-nested.png");
  });

  test("side by side: the grid view of a single page has no group header", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, {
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
    }, { view: "grid" });
    const table = page.locator(".st-translation-table").filter({ visible: true });
    await expect(table.locator(".st-translation-group--single")).toBeVisible();
    await waitForTableRows(table);
    await movePointerAway(page);
    await compareScreenshot(page, table, "translation-side-by-side-grid-single-page.png");
  });

  test("side by side: the form view with the translate action states, and the side panel", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1100 });
    await setMachineTranslationHandler(page);
    await openTranslation(page, formViewJSON);
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".sd-header__text .svc-translation-state--translated")).toBeVisible();
    // The page has no title and no description: no header row and no action.
    await expect(target.locator(".sd-page__title")).toHaveCount(0);
    await expect(target.locator("[data-name=q1] .svc-translation-state--translated")).toBeVisible();
    await expect(target.locator("[data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/2");
    await expect(target.locator("[data-name=q3] .svc-translation-state--untranslated")).toHaveText("3/4");
    await expect(target.locator("[data-name=q3] .svc-string-editor--untranslated")).toHaveText("Performance");
    const sidebar = page.locator(".svc-side-bar");
    await expect(sidebar.locator(".st-language-settings__progress")).toHaveText("6 of 9 strings translated");
    await expect(sidebar.getByRole("button", { name: "Auto-translate All" })).toBeEnabled();
    await expect(sidebar.getByRole("button", { name: "Clear All" })).toBeEnabled();
    await movePointerAway(page);
    await compareScreenshot(page, ".svc-creator", "translation-side-by-side.png");
    await compareScreenshot(page, sidebar, "translation-side-by-side-side-panel.png");
  });

  test("side by side: the Clear all alert, then the side panel with nothing translated", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await setMachineTranslationHandler(page);
    await openTranslation(page, formViewJSON);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    await expect(progress).toHaveText("6 of 9 strings translated");
    await sidebar.getByRole("button", { name: "Clear All" }).click();
    const alert = page.locator(".sv-popup.svc-creator-confirm-dialog");
    await expect(alert.locator(".svc-creator-confirm-dialog__title")).toHaveText("Clear all translations for Français?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await waitForAlert(page, alert);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, alert.locator(".sv-popup__container"), "translation-side-by-side-clear-all-alert.png");
    await showContentBehindPopup(page);

    await alert.getByRole("button", { name: "Clear" }).click();
    await expect(alert).toHaveCount(0);
    await expect(progress).toHaveText("0 of 9 strings translated");
    await expect(sidebar.getByRole("button", { name: "Clear All" })).toBeDisabled();
    await movePointerAway(page);
    await compareScreenshot(page, sidebar, "translation-side-by-side-side-panel-nothing-translated.png");
  });

  test("side by side: the element strings dialog with a translated and an untranslated target cell", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, {
      locale: "fr",
      pages: [{
        name: "page1",
        elements: [{
          type: "text", name: "q1",
          title: { default: "Which of the following features do you value the most?", fr: "Quelles fonctionnalités appréciez-vous le plus ?" }, // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
          description: "Please select no more than three features."
        }]
      }]
    });
    await page.locator(".st-side-by-side__target [data-name=q1] .svc-translation-state--untranslated").click();
    const dialog = getElementStringsDialog(page);
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("Which of the following features do you value the most?");
    await expect(dialog.getByRole("radio", { name: "Used Strings" })).toBeChecked();
    await expect(getTargetCell(dialog)).toHaveCount(2);
    await expect(getTargetCell(getStringRow(dialog, "Question title"))).toHaveValue("Quelles fonctionnalités appréciez-vous le plus ?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    const descriptionCell = getTargetCell(getStringRow(dialog, "Question description"));
    await expect(descriptionCell).toHaveValue("");
    await expect(descriptionCell).toHaveAttribute("placeholder", "Please select no more than three features.");
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-element-dialog.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the Untranslated strings dialog of a single page is sized by its content", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, formViewJSON);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate Manually" }).click();
    const dialog = getUntranslatedDialog(page);
    await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
    await expect(getTargetCell(dialog)).toHaveCount(3);
    await waitForDialog(page, dialog);
    // Sized by its content, and nothing scrolls inside it.
    expectContentSized(await getDialogGeometry(dialog));
    const container = dialog.locator(".sv-popup__container");
    expect(await dialog.locator(".sv-popup__scrolling-content").evaluate((el: HTMLElement) => el.scrollHeight <= el.clientHeight)).toBe(true);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, container, "translation-side-by-side-untranslated-dialog-single-page.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the Untranslated strings dialog of several pages takes the full height, one group collapsed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, twoPagesTitledJSON);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate Manually" }).click();
    const dialog = getUntranslatedDialog(page);
    const groupTitles = dialog.locator(".st-translation-group .st-panel__title");
    await expect(groupTitles).toHaveCount(2);
    await expect(groupTitles.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(groupTitles.nth(1)).toHaveAttribute("aria-expanded", "false");
    await expect(getTargetCell(dialog)).toHaveCount(3);
    await waitForDialog(page, dialog);
    expectFullHeight(await getDialogGeometry(dialog));
    const container = dialog.locator(".sv-popup__container");
    await hideContentBehindPopup(page);
    await compareScreenshot(page, container, "translation-side-by-side-untranslated-dialog-pages.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the grid view of several pages, one group expanded and one collapsed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 });
    await openTranslation(page, twoPagesTitledJSON, { view: "grid" });
    const table = page.locator(".st-translation-table").filter({ visible: true });
    const groups = table.locator(".st-translation-group");
    await expect(groups).toHaveCount(2);
    await expect(groups.nth(0).locator(".st-panel__title")).toHaveAttribute("aria-expanded", "true");
    await expect(groups.nth(1).locator(".st-panel__title")).toHaveAttribute("aria-expanded", "false");
    await expect(groups.nth(0).locator(".st-panel__description")).toHaveText("1/4");
    await expect(groups.nth(1).locator(".st-panel__description")).toHaveText("0/1");
    await waitForTableRows(table);
    await movePointerAway(page);
    await compareScreenshot(page, table, "translation-side-by-side-grid-groups.png");
  });

  test("side by side: the grid view with a focused target cell", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, twoPagesTitledJSON, { view: "grid" });
    // The first row of q2: its Element cell spans the choice rows under it.
    await waitForTableRows(page);
    const row = page.locator(".st-strings tbody tr")
      .filter({ has: page.locator(".st-translation-table__cell--element", { hasText: "q2" }) }).first();
    await expect(row.locator(".st-translation-table__cell--string")).toHaveText("Question title");
    const cell = getTargetCell(row);
    await cell.focus();
    await expect(cell).toBeFocused();
    await movePointerAway(page);
    // The caret is hidden by the screenshot itself (caret: "hide").
    await compareScreenshot(page, row, "translation-side-by-side-grid-focused-cell.png");
  });

  test("side by side: a right-to-left target language mirrors the action column and the gaps", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // The language of the e2e test "translate actions: a right-to-left target language ...".
    const description = "A description that is long enough to wrap onto a second line in the pane, and then onto a third one.";
    await openTranslation(page, {
      title: "Customer Experience Survey",
      description,
      pages: [{
        name: "page1",
        elements: [{
          type: "panel", name: "outer", title: "Company details", description,
          elements: [{ type: "text", name: "q1", title: "Company name", description }]
        }]
      }]
    }, { targetLocale: "ar" });
    const target = page.locator(".st-side-by-side__target");
    // The survey, the panel and the question: page1 has no title and no description, so no action.
    await expect(target.locator(".svc-translation-state")).toHaveCount(3);
    await expect.poll(() => target.locator(".svc-translation-state").first().evaluate(el => getComputedStyle(el).direction)).toBe("rtl");
    // Mirrored: every action sits at the inline end, left of its title.
    await expect.poll(() => target.locator(".svc-translation-state").evaluateAll(actions => actions.every(action => {
      const title = action.closest(".sv-title-actions")!.querySelector(".sv-title-actions__title")!;
      return action.getBoundingClientRect().right <= title.getBoundingClientRect().left;
    }))).toBe(true);
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-rtl.png");
  });

  test("side by side: flattened dropdown and tagbox choices in both panes, before and after Show more", async ({ page }) => {
    // Tall enough for both questions with every choice shown.
    await page.setViewportSize({ width: 1440, height: 1500 });
    const choices: Array<any> = [{ value: "a", text: { default: "AA", de: "AA de" } }];
    for (let i = 2; i <= 12; i++) choices.push("Item " + i);
    await openTranslation(page, {
      locale: "de",
      pages: [{
        name: "page1",
        elements: [
          { type: "dropdown", name: "q5", title: "Dropdown", choices },
          { type: "tagbox", name: "q6", title: "Tag box", choices: ["Tag 1", { value: "t2", text: { default: "Tag 2", de: "Etikett 2" } }] }
        ]
      }]
    });
    const sourceChoices = page.locator(".st-side-by-side__source [data-name=q5] .svc-question__dropdown-choice");
    const targetChoices = page.locator(".st-side-by-side__target [data-name=q5] .svc-question__dropdown-choice");
    await expect(sourceChoices).toHaveCount(10);
    await expect(targetChoices).toHaveCount(10);
    await expect(page.locator(".st-side-by-side__target [data-name=q6] .svc-question__dropdown-choice")).toHaveCount(2);
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-choices.png");

    await page.locator(".st-side-by-side__target [data-name=q5]").getByRole("button", { name: "Show more" }).click();
    await expect(targetChoices).toHaveCount(12);
    await expect(sourceChoices).toHaveCount(12);
    await resetFocusToBody(page);
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-choices-show-more.png");
  });

  test("side by side: html questions edited in place, html with a table is read-only", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, {
      locale: "de",
      elements: [
        { type: "text", name: "q1", title: { default: "Full name", de: "Name" } },
        { type: "html", name: "q2", html: { default: "<p>Your request is <b>approved</b>.</p>", de: "Ihr Antrag ist <strong>genehmigt</strong>." } },
        { type: "html", name: "q3", html: "<p>The reduction is spread evenly over the twelve months of the leave year.</p><ul><li>Monthly</li><li>Yearly</li></ul>" },
        { type: "html", name: "q4", html: "<table><tbody><tr><td>Hours</td><td>Days</td></tr></tbody></table>" },
        { type: "panel", name: "panel1", title: "Panel", elements: [{ type: "html", name: "q5", html: "<p>Nested text</p>" }] }
      ]
    });
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".st-html-question .svc-translation-state")).toHaveCount(4);
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-html.png");
  });

  test("side by side: an empty survey title shows a placeholder with a translate action, an empty page has no header", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 700 });
    await openTranslation(page, {
      locale: "de",
      description: "Survey description",
      pages: [{ name: "page1", elements: [{ type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }] }]
    });
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator("[aria-placeholder='Survey Title']")).toBeVisible();
    await expect(target.locator(".sd-container-modern__title .svc-translation-state--untranslated")).toBeVisible();
    await expect(target.locator(".sd-page__title")).toHaveCount(0);
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-empty.png");
  });

  test("side by side: the mobile view, and the element strings dialog as an overlay", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, twoPagesTitledJSON, { mobile: true });
    await expect(page.locator(".svc-side-bar")).toBeHidden();
    await expect(page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/3");
    await movePointerAway(page);
    await compareScreenshot(page, ".svc-creator", "translation-side-by-side-mobile.png");

    await page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state").click();
    const dialog = getElementStringsDialog(page);
    await expect(dialog).toHaveClass(/sv-popup--modal-overlay/);
    await expect(getTargetCell(dialog)).toHaveCount(3);
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-mobile-dialog.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the mobile view, the Untranslated strings dialog wraps each row into two lines", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, twoPagesTitledJSON, { mobile: true });
    // The tab adds no button for the side panel in the mobile view: it is opened through the API.
    await page.evaluate(() => (window as any).creator.sidebar.expandSidebar());
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate Manually" }).click();
    const dialog = getUntranslatedDialog(page);
    await expect(dialog).toHaveClass(/sv-popup--modal-overlay/);
    await expect(getTargetCell(dialog).first()).toBeVisible();
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-mobile-untranslated-strings-dialog.png");
    await closeDialog(page, dialog);
  });

  test("multiple languages: the mobile view wraps each row of the strings table, two locale columns to a line", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTranslation(page, {
      pages: [{
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1", fr: "Question 1 fr" } },
          { type: "checkbox", name: "q2", title: "Question 2", choices: ["Item 1", { value: "Item 2", text: { default: "Item 2", de: "Element 2" } }] }
        ]
      }]
    }, { mode: "multipleLanguages" });
    const table = page.locator(".st-translation-table--pages");
    await expect(table.locator("thead .st-table__cell--header").filter({ hasText: "Target: Fran" })).toBeVisible();
    await page.setViewportSize({ width: 375, height: 900 });
    await expect.poll(() => page.evaluate(() => (window as any).creator.isMobileView)).toBe(true);
    // The cells grow to their text when they render and when they are edited, not when the table gets
    // narrower: the tab is rendered again at the phone width, as a phone opens it (the mobile tab bar
    // has no Translation item, so through the API).
    await page.evaluate(() => {
      const creator = (window as any).creator;
      creator.makeNewViewActive("designer");
      creator.makeNewViewActive("translation");
    });
    await expect(page.locator(".svc-side-bar")).toBeHidden();
    await expect(table.locator("thead .st-table__cell--header").filter({ hasText: "Target: Fran" })).toBeVisible();
    await waitForTableRows(table);
    await movePointerAway(page);
    await compareScreenshot(page, table.locator(".st-translation-group").first(), "translation-multiple-languages-mobile.png");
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

  test("tranlation property grid with a scrollbar, multiple languages mode", async ({ page }) => {
    // A low window makes the languages list taller than the side panel: its scrollbar must sit at the
    // panel edge, not inside the side padding of the panel content.
    await page.setViewportSize({ width: 1600, height: 450 });
    await openTranslation(page, {
      pages: [{
        name: "page1",
        elements: [{
          type: "text",
          name: "question1",
          title: { default: "Question 1", fr: "Question 1 fr", de: "Frage 1", es: "Pregunta 1", it: "Domanda 1" }
        }]
      }]
    }, { mode: "multipleLanguages" });
    const root = page.locator(".spg-root-modern.st-properties");
    const scroller = root.locator(".sv-scroll__scroller").first();
    await expect.poll(() => scroller.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    // The scrollbar shows while the pointer is over the panel: the pointer rests on the "Actions" caption, plain text.
    await root.locator(".st-language-settings__caption").hover();
    await expect(root.locator(".sv-scroll__scrollbar").first()).toBeVisible();
    await compareScreenshot(page, root, "translation-property-grid-scrollbar.png");
  });

  test("tranlation property grid + onMachineTranslate", async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1440 });
    await setMachineTranslationHandler(page);
    await openTranslation(page, {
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
    }, { mode: "multipleLanguages" });
    const translationDialog = page.locator(".st-translation-dialog .sv-popup__body-content");
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Català" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await page.locator(".spg-question[data-name=locales] .spg-table__row").filter({ hasText: "Català" }).getByRole("button", { name: "Auto-translate All" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await compareScreenshot(page, translationDialog, "translation-auto-translate-popup.png");
    await showContentBehindPopup(page);
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(translationDialog.filter({ visible: true })).toHaveCount(0);
    await getTargetCell(getStringRow(page, "Question title")).pressSequentially("translated");
    await page.locator(".spg-title .sd-action").first().click();
    await page.locator("span", { hasText: "Dansk" }).click();
    await page.locator(".spg-question[data-name=locales] .spg-table__row").filter({ hasText: "Dansk" }).getByRole("button", { name: "Auto-translate All" }).click();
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