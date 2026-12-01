import { url, test, expect, setJSON, getJSON, getTabbedMenuItemByText, getBarItemByTitle, getListItemByText } from "../helper";

const title = "Translation tab";

// Two pages, German for one string: the tab shows the default language (the Source column) and
// Deutsch (the Target column).
const twoPagesJson = {
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        { type: "checkbox", name: "q2", choices: ["Item 1", "Item 2"] }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
  ]
};
async function openMultipleLanguagesTab(page, json: any = twoPagesJson) {
  await page.goto(url);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await setJSON(page, json);
  await getTabbedMenuItemByText(page, "Translation").click();
  await expect(page.locator(".st-strings")).toBeVisible();
}
// A page group of the strings table: a collapsible panel with the page title and, with a single
// Target column, the "{translated}/{total}" count.
function getGroup(page, pageName: string) {
  return page.locator(".st-translation-group").filter({ has: page.locator(".st-panel__title", { hasText: pageName }) });
}
// A string's row, found by the text of its String cell.
function getRow(page, stringText: string) {
  return page.locator(".st-strings tbody tr")
    .filter({ has: page.locator(".st-translation-table__cell--string", { hasText: stringText }) }).first();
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

// Opens the machine-translation dialog of the Deutsch strings from a fresh page.
async function openMachineTranslationDialog(page, pages: Array<any>) {
  await page.goto(url);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.evaluate(() => {
    (window as any).creator.onMachineTranslate.add(() => { });
  });
  await setJSON(page, { locale: "de", pages });
  await getTabbedMenuItemByText(page, "Translation").click();
  await page.locator("button[title='Auto-translate All']").last().click();
  return page.locator(".sv-popup.st-machine-translation-dialog");
}
// The box of a dialog and the room the overlay leaves for it (inside its padding), measured once the
// opening animation (a slide up) is over.
async function getDialogGeometry(dialog) {
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toHaveClass(/sv-popup--enter/);
  const overlay = await dialog.evaluate((el: HTMLElement) => {
    const style = getComputedStyle(el);
    return { top: parseFloat(style.paddingTop), height: el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) };
  });
  const box = (await dialog.locator(".sv-popup__container").boundingBox())!;
  return { overlay, box };
}

test.describe(title, () => {
  test("add language", async ({ page }) => {
    await page.goto(url);
    await page.setViewportSize({ width: 1920, height: 1080 });

    // The table of the grid view: the header row is the first row of the page group, and the locale
    // columns are the Source and Target ones (the Question and String columns come first).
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
    await setJSON(page, json);

    await getTabbedMenuItemByText(page, "Translation").click();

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
    const item1Target = getRow(page, "Choices: Item 1").locator(".st-translation-table__cell--target textarea");
    await item1Target.fill("Element 1");
    await page.keyboard.press("Tab");
    await expect(count).toHaveText("2/4");
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });

    // An untranslated Target cell shows the source text, muted.
    const item2Target = getRow(page, "Choices: Item 2").locator(".st-translation-table__cell--target textarea");
    await expect(item2Target).toHaveValue("");
    await expect(item2Target).toHaveAttribute("placeholder", "Item 2");
    let colors = await getPlaceholderColors(item2Target);
    expect(colors.placeholder).toBe(colors.muted);
    expect(colors.placeholder).not.toBe(colors.text);
    // q2 has no title of its own: its empty Source cell shows the name, muted as well.
    const q2Source = getGroup(page, "page1").locator("tbody tr").filter({ hasText: "q2" }).first()
      .locator(".st-translation-table__cell--source textarea");
    await expect(q2Source).toHaveValue("");
    await expect(q2Source).toHaveAttribute("placeholder", "q2");
    colors = await getPlaceholderColors(q2Source);
    expect(colors.placeholder).toBe(colors.muted);
  });

  test("adding a language adds its Target column and hides the count; removing it drops the column and its texts", async ({ page }) => {
    await openMultipleLanguagesTab(page);
    const header = getGroup(page, "page1").locator("thead th");
    const count = getGroup(page, "page1").locator(".st-panel__description");
    const titleRow = getRow(page, "Question title");
    await expect(header).toHaveText(["Question", "String", "Source: Default (English)", "Target: Deutsch"]);
    // A single Target column: the group shows its count.
    await expect(count).toHaveText("1/4");

    await page.getByRole("button", { name: "Add Language" }).click();
    await page.locator("span").getByText("Français").click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await expect(header).toHaveText(["Question", "String", "Source: Default (English)", "Target: Deutsch", "Target: Français"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    await expect(titleRow.locator(".st-translation-table__cell--source")).toHaveCount(1);
    await expect(titleRow.locator(".st-translation-table__cell--target")).toHaveCount(2);
    // Two Target columns: no count.
    await expect(count).toHaveCount(0);
    await titleRow.locator(".st-translation-table__cell--target textarea").nth(1).fill("Question 1 fr");
    await page.keyboard.press("Tab");
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1", fr: "Question 1 fr" });

    // Removing the language deletes its texts, after a confirmation.
    await page.locator(".spg-table__row").filter({ hasText: "Français" }).getByRole("button", { name: "Remove" }).click(); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    const confirm = page.locator(".sv-popup--confirm");
    await expect(confirm).toContainText("Are you certain you wish to delete all strings for this language?");
    await confirm.getByRole("button", { name: "OK" }).click();
    await expect(confirm).toHaveCount(0);
    await expect(header).toHaveText(["Question", "String", "Source: Default (English)", "Target: Deutsch"]);
    await expect(count).toHaveText("1/4");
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
    const page2Elements = getGroup(page, "page2").locator(".st-translation-table__cell--question");
    await expect(page2Elements.first()).toHaveText("page2");
    await expect(page2Elements.filter({ hasText: "q4" })).toHaveCount(1);

    await getBarItemByTitle(page, "page2").click();
    await getListItemByText(page, "All Pages").click();
    await expect(page.locator(".st-translation-group")).toHaveCount(2);
    await expect(page.locator(".st-translation-group--single")).toHaveCount(0);
    await expect(getGroup(page, "page1").locator(".st-panel__title")).toHaveAttribute("aria-expanded", "true");
    await expect(getGroup(page, "page2").locator(".st-panel__title")).toHaveAttribute("aria-expanded", "false");
  });

  test("the machine-translation dialog: the full height with several pages, kept when a group collapses or expands", async ({ page }) => {
    const dialog = await openMachineTranslationDialog(page, [
      {
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
          { type: "checkbox", name: "q2", choices: ["Item 1", "Item 2"] }
        ]
      },
      { name: "page2", elements: [{ type: "text", name: "q4", title: "Question 4" }] }
    ]);
    const { overlay, box } = await getDialogGeometry(dialog);
    expect(Math.round(box.y)).toBe(Math.round(overlay.top));
    expect(Math.round(box.height)).toBe(Math.round(overlay.height));

    const container = dialog.locator(".sv-popup__container");
    const groupTitle = dialog.locator(".st-translation-group .st-panel__title").first();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
    await groupTitle.click();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "false");
    expect(await container.boundingBox()).toEqual(box);
    await groupTitle.click();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
    expect(await container.boundingBox()).toEqual(box);
  });

  test("the machine-translation dialog: sized by its content with a single page, up to the full height", async ({ page }) => {
    let dialog = await openMachineTranslationDialog(page, [
      { name: "page1", elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }] }
    ]);
    await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
    const short = await getDialogGeometry(dialog);
    expect(short.box.height).toBeLessThan(short.overlay.height * 0.75);
    expect(short.box.y).toBeGreaterThan(short.overlay.top);

    const elements: Array<any> = [];
    for (let i = 1; i <= 40; i++) elements.push({ type: "text", name: "q" + i });
    dialog = await openMachineTranslationDialog(page, [{ name: "page1", elements }]);
    await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
    const long = await getDialogGeometry(dialog);
    expect(Math.round(long.box.y)).toBe(Math.round(long.overlay.top));
    expect(Math.round(long.box.height)).toBe(Math.round(long.overlay.height));
  });
});
