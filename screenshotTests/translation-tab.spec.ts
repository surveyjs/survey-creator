import type { Locator, Page } from "@playwright/test";
import { test, expect, url, getTabbedMenuItemByText, getBarItemByTitle, setJSON, setCreatorProp, getListItemByText, compareScreenshot, hideContentBehindPopup, showContentBehindPopup, loadCreatorLocales, resetFocusToBody } from "./helper";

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
// Two pages, German target: page1 has 1 of 4 strings translated, page2 none of 1.
const twoPagesJSON = {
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

async function openSideBySide(page: Page, json: any, options: { [name: string]: any } = {}) {
  await setJSON(page, json);
  await setCreatorProp(page, "translationMode", "sideBySide");
  for (const name of Object.keys(options)) {
    await setCreatorProp(page, name, options[name]);
  }
  await getTabbedMenuItemByText(page, "Translation").click();
}
// A machine-translation handler: the side panel shows Auto-translate All only with one. No test
// clicks the button, so it is never called.
async function addMachineTranslationHandler(page: Page) {
  await page.evaluate(() => {
    (window as any).creator.onMachineTranslate.add(() => { });
  });
}
// Off the page, so the pointer hovers nothing: (0, 0) is on the Designer tab, which has a hover style.
async function movePointerAway(page: Page) {
  await page.mouse.move(-1, -1);
}
// A dialog is ready for a screenshot when its opening animation (a slide up) is over and nothing in it
// has the focus, so no focus ring shows. The popup focuses its first input 100 ms after it shows; the
// element strings dialog also focuses its first untranslated cell itself, before that. The overlay of
// the mobile view has no animation to wait for. So once the focus is inside, it is taken away until it
// has stayed away for 200 ms. The pointer goes away as well, so it hovers nothing.
async function waitForDialog(page: Page, dialog: Locator) {
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toHaveClass(/sv-popup--enter/);
  await expect(dialog.locator(":focus")).toHaveCount(1);
  await page.waitForFunction(() => {
    const w = window as any;
    const root = w.creator.rootElement.getRootNode();
    const active = root.activeElement as HTMLElement;
    const now = Date.now();
    if (!!active && active !== document.body && !!active.closest(".sv-popup")) {
      active.blur();
      w.__dialogBlurredAt = now;
    }
    if (w.__dialogBlurredAt === undefined) w.__dialogBlurredAt = now;
    if (now - w.__dialogBlurredAt < 200) return false;
    delete w.__dialogBlurredAt;
    return true;
  }, undefined, { polling: 20 });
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
  await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
  await expect(dialog).toHaveCount(0);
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

  test("side by side: the form view with every translate action state, and the side panel", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1100 });
    await addMachineTranslationHandler(page);
    await openSideBySide(page, formViewJSON);
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".sd-header__text .svc-translation-state--translated")).toBeVisible();
    await expect(target.locator(".sd-page__title .svc-translation-state--none")).toBeVisible();
    await expect(target.locator("[data-name=q1] .svc-translation-state--translated")).toBeVisible();
    await expect(target.locator("[data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/2");
    await expect(target.locator("[data-name=q3] .svc-translation-state--untranslated")).toHaveText("3/4");
    await expect(target.locator("[data-name=q3] .svc-string-editor--untranslated")).toHaveText("Performance");
    const sidebar = page.locator(".svc-side-bar");
    await expect(sidebar.locator(".st-language-settings__progress")).toHaveText("6 of 9 strings translated");
    await expect(sidebar.getByRole("button", { name: "Auto-translate All" })).toBeEnabled();
    await expect(sidebar.getByRole("button", { name: "Clear all" })).toBeEnabled();
    await movePointerAway(page);
    await compareScreenshot(page, ".svc-creator", "translation-side-by-side.png");
    await compareScreenshot(page, sidebar, "translation-side-by-side-side-panel.png");
  });

  test("side by side: the Clear all alert, then the side panel with nothing translated", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await addMachineTranslationHandler(page);
    await openSideBySide(page, formViewJSON);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    await expect(progress).toHaveText("6 of 9 strings translated");
    await sidebar.getByRole("button", { name: "Clear all" }).click();
    const alert = page.locator(".sv-popup.svc-creator-confirm-dialog");
    await expect(alert.locator(".svc-creator-confirm-dialog__title")).toHaveText("Clear all translations?");
    await waitForAlert(page, alert);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, alert.locator(".sv-popup__container"), "translation-side-by-side-clear-all-alert.png");
    await showContentBehindPopup(page);

    await alert.getByRole("button", { name: "Clear" }).click();
    await expect(alert).toHaveCount(0);
    await expect(progress).toHaveText("0 of 9 strings translated");
    await expect(sidebar.getByRole("button", { name: "Clear all" })).toBeDisabled();
    await movePointerAway(page);
    await compareScreenshot(page, sidebar, "translation-side-by-side-side-panel-nothing-translated.png");
  });

  test("side by side: the element strings dialog with a translated and an untranslated target cell", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, {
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
    const dialog = page.locator(".sv-popup.st-element-strings-dialog");
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("Which of the following features do you value the most?");
    await expect(dialog.getByRole("radio", { name: "Used Strings" })).toBeChecked();
    const targets = dialog.locator(".st-translation-table__cell--target textarea");
    await expect(targets).toHaveCount(2);
    await expect(targets.nth(0)).toHaveValue("Quelles fonctionnalités appréciez-vous le plus ?"); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await expect(targets.nth(1)).toHaveValue("");
    await expect(targets.nth(1)).toHaveAttribute("placeholder", "Please select no more than three features.");
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-element-dialog.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the Untranslated strings dialog of a single page is sized by its content", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, formViewJSON);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
    await expect(dialog.locator(".st-translation-table__cell--target textarea")).toHaveCount(3);
    await waitForDialog(page, dialog);
    // Sized by its content: well under the full height (the overlay inside its padding), and nothing
    // scrolls inside it.
    const overlay = await dialog.evaluate((el: HTMLElement) => {
      const style = getComputedStyle(el);
      return el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    });
    const container = dialog.locator(".sv-popup__container");
    expect((await container.boundingBox())!.height).toBeLessThan(overlay - 100);
    expect(await dialog.locator(".sv-popup__scrolling-content").evaluate((el: HTMLElement) => el.scrollHeight <= el.clientHeight)).toBe(true);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, container, "translation-side-by-side-untranslated-dialog-single-page.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the Untranslated strings dialog of several pages takes the full height, one group collapsed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, twoPagesJSON);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    const groupTitles = dialog.locator(".st-translation-group .st-panel__title");
    await expect(groupTitles).toHaveCount(2);
    await expect(groupTitles.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(groupTitles.nth(1)).toHaveAttribute("aria-expanded", "false");
    await expect(dialog.locator(".st-translation-table__cell--target textarea")).toHaveCount(3);
    await waitForDialog(page, dialog);
    // The full height: the container fills the overlay inside its padding.
    const overlay = await dialog.evaluate((el: HTMLElement) => {
      const style = getComputedStyle(el);
      return el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    });
    const container = dialog.locator(".sv-popup__container");
    expect(Math.round((await container.boundingBox())!.height)).toBe(Math.round(overlay));
    await hideContentBehindPopup(page);
    await compareScreenshot(page, container, "translation-side-by-side-untranslated-dialog-pages.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the grid view of several pages, one group expanded and one collapsed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 });
    await openSideBySide(page, twoPagesJSON, { translationSideBySideView: "grid" });
    const table = page.locator(".st-translation-table").filter({ visible: true });
    const groups = table.locator(".st-translation-group");
    await expect(groups).toHaveCount(2);
    await expect(groups.nth(0).locator(".st-panel__title")).toHaveAttribute("aria-expanded", "true");
    await expect(groups.nth(1).locator(".st-panel__title")).toHaveAttribute("aria-expanded", "false");
    await expect(groups.nth(0).locator(".st-panel__description")).toHaveText("1/4");
    await expect(groups.nth(1).locator(".st-panel__description")).toHaveText("0/1");
    await movePointerAway(page);
    await compareScreenshot(page, table, "translation-side-by-side-grid-groups.png");
  });

  test("side by side: the grid view with a focused target cell", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, twoPagesJSON, { translationSideBySideView: "grid" });
    // The first row of q2: its Question cell spans the choice rows under it.
    const row = page.locator(".st-strings tbody tr")
      .filter({ has: page.locator(".st-translation-table__cell--question", { hasText: "q2" }) }).first();
    await expect(row.locator(".st-translation-table__cell--string")).toHaveText("Question title");
    const cell = row.locator(".st-translation-table__cell--target textarea");
    await cell.focus();
    await expect(cell).toBeFocused();
    await movePointerAway(page);
    // The caret is hidden by the screenshot itself (caret: "hide").
    await compareScreenshot(page, row, "translation-side-by-side-grid-focused-cell.png");
  });

  test("side by side: the vertical orientation", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, twoPagesJSON, { translationFormViewOrientation: "vertical" });
    const content = page.locator(".st-side-by-side");
    await expect(content).toHaveClass(/st-side-by-side--vertical/);
    await expect(page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/3");
    await movePointerAway(page);
    await compareScreenshot(page, content, "translation-side-by-side-vertical.png");
  });

  test("side by side: a right-to-left target language mirrors the action column and the gaps", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // The language of the e2e test "translate actions: a right-to-left target language ...".
    const description = "A description that is long enough to wrap onto a second line in the pane, and then onto a third one.";
    await openSideBySide(page, {
      title: "Customer Experience Survey",
      description,
      pages: [{
        name: "page1",
        elements: [{
          type: "panel", name: "outer", title: "Company details", description,
          elements: [{ type: "text", name: "q1", title: "Company name", description }]
        }]
      }]
    });
    await page.evaluate(() => { (window as any).creator.getPlugin("translation").model.targetLocale = "ar"; });
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".svc-translation-state")).toHaveCount(4);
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
    await openSideBySide(page, {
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

  test("side by side: empty survey and page titles show placeholders with translate actions", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 700 });
    await openSideBySide(page, {
      locale: "de",
      description: "Survey description",
      pages: [{ name: "page1", elements: [{ type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }] }]
    });
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator("[aria-placeholder='Survey Title']")).toBeVisible();
    await expect(target.locator("[aria-placeholder='Page 1']")).toBeVisible();
    await expect(target.locator(".sd-container-modern__title .svc-translation-state--untranslated")).toBeVisible();
    await expect(target.locator(".sd-page__title .svc-translation-state--none")).toBeVisible();
    await movePointerAway(page);
    await compareScreenshot(page, ".st-side-by-side", "translation-side-by-side-empty.png");
  });

  test("side by side: the mobile view, and the element strings dialog as an overlay", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, twoPagesJSON);
    await expect(page.locator(".st-side-by-side__target")).toBeVisible();
    // The phone size of mobile-view.spec.ts. The mobile tab bar offers the Designer and the Preview
    // only, so the tab is opened at the desktop width first.
    await page.setViewportSize({ width: 375, height: 900 });
    await expect.poll(() => page.evaluate(() => (window as any).creator.isMobileView)).toBe(true);
    await expect(page.locator(".svc-side-bar")).toBeHidden();
    await expect(page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/3");
    await movePointerAway(page);
    await compareScreenshot(page, ".svc-creator", "translation-side-by-side-mobile.png");

    await page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state").click();
    const dialog = page.locator(".sv-popup.st-element-strings-dialog");
    await expect(dialog).toHaveClass(/sv-popup--modal-overlay/);
    await expect(dialog.locator(".st-translation-table__cell--target textarea")).toHaveCount(3);
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-mobile-dialog.png");
    await closeDialog(page, dialog);
  });

  test("side by side: the mobile view, the Untranslated strings dialog wraps each row into two lines", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openSideBySide(page, twoPagesJSON);
    await expect(page.locator(".st-side-by-side__target")).toBeVisible();
    await page.setViewportSize({ width: 375, height: 900 });
    await expect.poll(() => page.evaluate(() => (window as any).creator.isMobileView)).toBe(true);
    // The tab adds no button for the side panel in the mobile view: it is opened through the API.
    await page.evaluate(() => (window as any).creator.sidebar.expandSidebar());
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await expect(dialog).toHaveClass(/sv-popup--modal-overlay/);
    await expect(dialog.locator(".st-translation-table__cell--target textarea").first()).toBeVisible();
    await waitForDialog(page, dialog);
    await hideContentBehindPopup(page);
    await compareScreenshot(page, dialog.locator(".sv-popup__container"), "translation-side-by-side-mobile-untranslated-strings-dialog.png");
    await closeDialog(page, dialog);
  });

  test("multiple languages: the mobile view wraps each row of the strings table, two locale columns to a line", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await setJSON(page, {
      pages: [{
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1", fr: "Question 1 fr" } },
          { type: "checkbox", name: "q2", title: "Question 2", choices: ["Item 1", { value: "Item 2", text: { default: "Item 2", de: "Element 2" } }] }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "multipleLanguages");
    await getTabbedMenuItemByText(page, "Translation").click();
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