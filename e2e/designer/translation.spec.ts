import { url, test, expect, getJSON, getBarItemByTitle, getListItemByText } from "../helper";
import {
  twoPagesJson, openTranslation, setMachineTranslationHandler, getGroup, getGroupTitle, getStringRow, getSourceCell, getTargetCell,
  getMachineTranslationDialog, getUntranslatedDialog, clickDone, getDialogGeometry, expectFullHeight, expectContentSized
} from "./translation-helper";

const title = "Translation tab";

// The multiple-languages mode: the strings table shows the default language (the Source column) and
// Deutsch (the Target column).
async function openMultipleLanguagesTab(page, json: any = twoPagesJson) {
  await openTranslation(page, json, { mode: "multipleLanguages" });
}
// The colour an empty cell shows its placeholder in, the cell's own text colour and the muted token.
async function getPlaceholderColors(textarea) {
  return textarea.evaluate((el: HTMLTextAreaElement) => {
    const probe = document.createElement("span");
    probe.style.color = "var(--sjs2-color-fg-basic-secondary)";
    el.parentElement!.appendChild(probe);
    const muted = getComputedStyle(probe).color;
    probe.remove();
    return { placeholder: getComputedStyle(el, "::placeholder").color, text: getComputedStyle(el).color, muted };
  });
}

// The dialogs that show the strings table of the whole survey, one group per page: the full height
// with several pages, sized by the content with a single page. The machine-translation dialog of the
// multiple-languages mode (opened by a language's Auto-translate All; it needs a machine-translation
// handler) and the Untranslated strings dialog of the side-by-side mode (opened by Translate manually).
const surveyStringsDialogs = [
  {
    name: "the machine-translation dialog",
    getDialog: getMachineTranslationDialog,
    // What scrolls when the table is taller than the dialog: the popup's content.
    scroller: ".sv-popup__scrolling-content",
    // Before the tab opens.
    prepare: (page) => setMachineTranslationHandler(page),
    open: async (page, pages: Array<any>) => {
      await openTranslation(page, { locale: "de", pages }, { mode: "multipleLanguages" });
      // The action of the last language in the Languages list: Deutsch when the survey has German
      // strings, otherwise the default language, the only one.
      await page.locator(".spg-question[data-name=locales] .spg-table__row").last().getByRole("button", { name: "Auto-translate All" }).click();
    },
    close: async (dialog) => {
      await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Cancel" }).click();
      await expect(dialog).toHaveCount(0);
    }
  },
  {
    name: "the Untranslated strings dialog",
    getDialog: getUntranslatedDialog,
    // The table itself, under the dialog's own header.
    scroller: ".st-root-modern.st-translation-table",
    prepare: async (_page) => { },
    open: async (page, pages: Array<any>) => {
      await openTranslation(page, { locale: "de", pages });
      await page.locator(".svc-side-bar").getByRole("button", { name: "Translate Manually" }).click();
    },
    close: clickDone
  }
];

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    await page.setViewportSize({ width: 1920, height: 1080 });
  });

  test("add language", async ({ page }) => {
    // The table of the grid view: the header row is the first row of the page group, and the locale
    // columns are the Source and Target ones (the Element and String columns come first).
    const localeCells = ".st-translation-table__cell--source, .st-translation-table__cell--target";
    const languageHeaderColumnSelector = page.locator(".st-strings .st-translation-table .st-table__cell--header")
      .filter({ hasText: /(Source|Target): / });
    const stringsColumnSelector = page.locator(".st-strings .st-translation-table tr")
      .filter({ has: page.locator(localeCells) }).first().locator(localeCells);
    const languagesSelector = page.locator(".spg-checkbox");
    const languageDefaultText = page.locator(".spg-table__question-wrapper").getByText("Default (English)");
    const languageDeText = page.locator(".spg-table__question-wrapper").getByText("Deutsch");
    const checkedClassName = "sd-checkbox--checked";
    const disabledClassName = "sd-checkbox--readonly";

    const json = {
      elements: [
        {
          type: "checkbox",
          name: "string_editor",
          choices: ["Item 1", "Item 2", "Item 3"]
        }
      ]
    };
    await openMultipleLanguagesTab(page, json);

    await expect(languageHeaderColumnSelector).toHaveCount(1);
    await expect(languageHeaderColumnSelector.nth(0)).toHaveText("Source: Default (English)");
    await expect(stringsColumnSelector).toHaveCount(1);

    await expect(languagesSelector).toHaveCount(1);
    await expect(languagesSelector.nth(0)).toHaveClass(new RegExp(disabledClassName));
    await expect(languagesSelector.nth(0)).toHaveClass(new RegExp(checkedClassName));
    await expect(languageDefaultText).toBeVisible();

    await page.getByRole("button", { name: "Add Language" }).click();
    await page.locator("span").getByText("Deutsch").click();
    await expect(languageHeaderColumnSelector).toHaveCount(2);
    await expect(languageHeaderColumnSelector.nth(1)).toHaveText("Target: Deutsch");
    await expect(stringsColumnSelector).toHaveCount(2);
    await expect(languagesSelector).toHaveCount(2);
    await expect(languagesSelector.nth(0)).not.toHaveClass(new RegExp(disabledClassName));
    await expect(languagesSelector.nth(0)).toHaveClass(new RegExp(checkedClassName));
    await expect(languageDefaultText).toBeVisible();
    await expect(languagesSelector.nth(1)).toHaveClass(new RegExp(checkedClassName));
    await expect(languageDeText).toBeVisible();

    await languagesSelector.nth(1).click();
    await expect(languageHeaderColumnSelector).toHaveCount(1);
    await expect(stringsColumnSelector).toHaveCount(1);
    await expect(languagesSelector.nth(1)).not.toHaveClass(new RegExp(checkedClassName));

    await languagesSelector.nth(1).click();
    await expect(languageHeaderColumnSelector).toHaveCount(2);
    await expect(stringsColumnSelector).toHaveCount(2);
    await expect(languagesSelector.nth(1)).toHaveClass(new RegExp(checkedClassName));
  });

  test("editing a language cell writes the JSON and moves the group count; an empty cell shows its placeholder muted", async ({ page }) => {
    await openMultipleLanguagesTab(page);
    const count = getGroup(page, "page1").locator(".st-panel__description");
    await expect(count).toHaveText("1/4");
    const item1Target = getTargetCell(getStringRow(page, "Choices: Item 1"));
    await item1Target.fill("Element 1");
    await page.keyboard.press("Tab");
    await expect(count).toHaveText("2/4");
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });

    // An untranslated Target cell shows the source text, muted.
    const item2Target = getTargetCell(getStringRow(page, "Choices: Item 2"));
    await expect(item2Target).toHaveValue("");
    await expect(item2Target).toHaveAttribute("placeholder", "Item 2");
    let colors = await getPlaceholderColors(item2Target);
    expect(colors.placeholder).toBe(colors.muted);
    expect(colors.placeholder).not.toBe(colors.text);
    // q2 has no title of its own: its empty Source cell shows the name, muted as well.
    const q2Source = getSourceCell(getGroup(page, "page1").locator("tbody tr").filter({ hasText: "q2" }).first());
    await expect(q2Source).toHaveValue("");
    await expect(q2Source).toHaveAttribute("placeholder", "q2");
    colors = await getPlaceholderColors(q2Source);
    expect(colors.placeholder).toBe(colors.muted);
  });

  test("adding a language adds its Target column and hides the count; removing it drops the column and its texts", async ({ page }) => {
    await openMultipleLanguagesTab(page);
    const header = getGroup(page, "page1").locator("thead th");
    const count = getGroup(page, "page1").locator(".st-panel__description");
    const titleRow = getStringRow(page, "Question title");
    await expect(header).toHaveText(["Element", "String", "Source: Default (English)", "Target: Deutsch"]);
    // A single Target column: the group shows its count.
    await expect(count).toHaveText("1/4");

    await page.getByRole("button", { name: "Add Language" }).click();
    await page.locator("span").getByText("Français").click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await expect(header).toHaveText(["Element", "String", "Source: Default (English)", "Target: Deutsch", "Target: Français"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await expect(titleRow.locator(".st-translation-table__cell--source")).toHaveCount(1);
    await expect(titleRow.locator(".st-translation-table__cell--target")).toHaveCount(2);
    // Two Target columns: no count.
    await expect(count).toHaveCount(0);
    await getTargetCell(titleRow).nth(1).fill("Question 1 fr");
    await page.keyboard.press("Tab");
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1", fr: "Question 1 fr" });

    // Removing the language deletes its texts, after a confirmation.
    await page.locator(".spg-table__row").filter({ hasText: "Français" }).getByRole("button", { name: "Remove" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    const confirm = page.locator(".sv-popup--confirm");
    await expect(confirm).toContainText("Are you certain you wish to delete all strings for this language?");
    await confirm.getByRole("button", { name: "OK" }).click();
    await expect(confirm).toHaveCount(0);
    await expect(header).toHaveText(["Element", "String", "Source: Default (English)", "Target: Deutsch"]);
    await expect(count).toHaveText("1/4");
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });
  });

  test("a deleted language comes back by the toolbar's Undo button and by Ctrl+Z, #8306", async ({ page }) => {
    await openMultipleLanguagesTab(page);
    const header = getGroup(page, "page1").locator("thead th");
    const withGerman = ["Element", "String", "Source: Default (English)", "Target: Deutsch"];
    const undoButton = page.locator(".svc-toolbar").getByRole("button", { name: "Undo" });
    const deleteGerman = async () => {
      await page.locator(".spg-table__row").filter({ hasText: "Deutsch" }).getByRole("button", { name: "Remove" }).click();
      const confirm = page.locator(".sv-popup--confirm");
      await confirm.getByRole("button", { name: "OK" }).click();
      await expect(confirm).toHaveCount(0);
      await expect(header).not.toHaveText(withGerman);
      expect((await getJSON(page)).pages[0].elements[0].title).toEqual("Question 1");
    };
    await expect(header).toHaveText(withGerman);

    await deleteGerman();
    await undoButton.click();
    await expect(header).toHaveText(withGerman);
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });

    await deleteGerman();
    // The shortcut works where the focus is in the Creator and not in a text input: on the Undo button here
    await undoButton.focus();
    await page.keyboard.press("Control+z");
    await expect(header).toHaveText(withGerman);
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });
  });

  test("Used Strings Only / All Strings and the page dropdown: All Strings adds the empty strings, a page shows its group alone with no header", async ({ page }) => {
    await openMultipleLanguagesTab(page);
    const group1Strings = getGroup(page, "page1").locator(".st-translation-table__cell--string");
    await expect(group1Strings).toHaveText(["Question title", "Question title", "Choices: Item 1", "Choices: Item 2"]);
    await getBarItemByTitle(page, "Used Strings Only").click();
    await getListItemByText(page, "All Strings").click();
    await expect(getBarItemByTitle(page, "All Strings")).toBeVisible();
    // The strings the survey does not use yet, the survey's own texts first: they open the first group.
    await expect(group1Strings.first()).toHaveText("Survey title");
    await expect(group1Strings.filter({ hasText: "Survey description" })).toHaveCount(1);

    await getBarItemByTitle(page, "All Pages").click();
    await getListItemByText(page, "page2").click();
    await expect(page.locator(".st-translation-group")).toHaveCount(1);
    await expect(page.locator(".st-translation-group--single")).toHaveCount(1);
    await expect(getGroup(page, "page2").locator(".sd-panel__header")).toHaveCount(1);
    await expect(getGroup(page, "page2").locator(".sd-panel__header")).toBeHidden();
    // All Strings is still on: the page's own strings come first, then q4's.
    const page2Elements = getGroup(page, "page2").locator(".st-translation-table__cell--element");
    await expect(page2Elements.first()).toHaveText("page2");
    await expect(page2Elements.filter({ hasText: "q4" })).toHaveCount(1);

    await getBarItemByTitle(page, "page2").click();
    await getListItemByText(page, "All Pages").click();
    await expect(page.locator(".st-translation-group")).toHaveCount(2);
    await expect(page.locator(".st-translation-group--single")).toHaveCount(0);
    await expect(getGroupTitle(page, "page1")).toHaveAttribute("aria-expanded", "true");
    await expect(getGroupTitle(page, "page2")).toHaveAttribute("aria-expanded", "false");
  });

  for (const item of surveyStringsDialogs) {
    test(`${item.name}: the full height with several pages, kept when a group collapses or expands`, async ({ page }) => {
      await item.prepare(page);
      await item.open(page, twoPagesJson.pages);
      const dialog = item.getDialog(page);
      const geometry = await getDialogGeometry(dialog);
      expectFullHeight(geometry);

      const container = dialog.locator(".sv-popup__container");
      const groupTitle = dialog.locator(".st-translation-group .st-panel__title").first();
      await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
      await groupTitle.click();
      await expect(groupTitle).toHaveAttribute("aria-expanded", "false");
      expect(await container.boundingBox()).toEqual(geometry.box);
      await groupTitle.click();
      await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
      expect(await container.boundingBox()).toEqual(geometry.box);
    });

    test(`${item.name}: sized by its content with a single page, up to the full height`, async ({ page }) => {
      await item.prepare(page);
      const dialog = item.getDialog(page);
      await item.open(page, [{ name: "page1", elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }] }]);
      await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
      expectContentSized(await getDialogGeometry(dialog));
      await item.close(dialog);

      const elements: Array<any> = [];
      for (let i = 1; i <= 40; i++) elements.push({ type: "text", name: "q" + i });
      await item.open(page, [{ name: "page1", elements }]);
      await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
      expectFullHeight(await getDialogGeometry(dialog));
      // The table scrolls inside the dialog.
      expect(await dialog.locator(item.scroller).evaluate((el: HTMLElement) => el.scrollHeight > el.clientHeight)).toBe(true);
    });
  }
});
