import { url, test, expect, setJSON, setCreatorProp, getJSON, getTabbedMenuItemByText, getBarItemByTitle, getListItemByText } from "../helper";

const title = "Translation tab - side by side";

const json = {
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

async function openSideBySideTranslation(page) {
  await setJSON(page, json);
  await setCreatorProp(page, "translationMode", "sideBySide");
  await getTabbedMenuItemByText(page, "Translation").click();
  await expect(page.locator(".st-side-by-side__source")).toBeVisible();
  await expect(page.locator(".st-side-by-side__target")).toBeVisible();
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
// The property grid dropdown: the input itself sits under the prefix-icon wrapper, so the
// wrapper is what gets clicked to open the list.
async function openLocaleDropdown(page, title: string) {
  await page.locator(".sd-dropdown__input").filter({ has: page.getByRole("combobox", { name: title }) }).click();
}
// The geometry of every translate action of the target pane, measured from the action's inline end
// (the right, or the left in a right-to-left language): the distance from the inline-end edge of the
// frame it belongs to (the closest card: a top-level element, or a nested panel with its own border),
// and the gaps to the title text box and to the description's content box.
async function getActionGeometry(page): Promise<Array<any>> {
  return page.locator(".st-side-by-side__target").evaluate((root: HTMLElement) => {
    return Array.from(root.querySelectorAll(".svc-translation-state")).map((action: HTMLElement) => {
      const rtl = getComputedStyle(action).direction === "rtl";
      const box = action.getBoundingClientRect();
      const frame = action.closest(".sd-element--with-frame, .sd-element--nested-with-borders");
      const title = action.closest(".sv-title-actions").querySelector(".sv-title-actions__title");
      const header = action.closest(".sd-element__header, .sd-page__header, .sd-header__text");
      const description = !!header ? header.querySelector(".sd-description") : null;
      const frameBox = !!frame ? frame.getBoundingClientRect() : undefined;
      const titleBox = title.getBoundingClientRect();
      const res: any = {
        title: (title as HTMLElement).innerText,
        toFrame: !!frameBox ? Math.round(rtl ? box.left - frameBox.left : frameBox.right - box.right) : undefined,
        titleGap: Math.round(rtl ? titleBox.left - box.right : box.left - titleBox.right)
      };
      if (!!description) {
        const descriptionBox = description.getBoundingClientRect();
        const style = getComputedStyle(description);
        res.descriptionGap = Math.round(rtl
          ? descriptionBox.left + parseFloat(style.paddingLeft) - box.right
          : box.left - (descriptionBox.right - parseFloat(style.paddingRight)));
      }
      return res;
    });
  });
}
function findByTitle(geometry: Array<any>, text: string): any {
  return geometry.filter(item => item.title.indexOf(text) === 0)[0];
}
// The element strings dialog: the strings table of one element, in a modal of its own.
function getStringsDialog(page) {
  return page.locator(".sv-popup.st-element-strings-dialog");
}
async function closeStringsDialog(page) {
  await getStringsDialog(page).locator(".sv-popup__body-footer button").click();
  await expect(getStringsDialog(page)).toHaveCount(0);
}
// The Used Strings / All Strings switch: a button group, its items are radio buttons.
function getStringsFilterItem(page, text: string) {
  return getStringsDialog(page).locator(".sv-button-group__item").filter({ hasText: text });
}
function getStringsFilterRadio(page, text: string) {
  return getStringsDialog(page).getByRole("radio", { name: text });
}
// A machine-translation handler that does not answer: it keeps every request in
// creator.e2eTranslationRequests (gone with the creator on a reused page), so a test can check the
// pending state and answer later.
// Register it before the tab opens: the side panel shows Auto-translate All only with a handler.
async function holdMachineTranslationRequests(page) {
  await page.evaluate(() => {
    const creator = (window as any).creator;
    creator.e2eTranslationRequests = [];
    creator.onMachineTranslate.add((_, options) => { creator.e2eTranslationRequests.push(options); });
  });
}
function getTranslationRequests(page): Promise<Array<{ fromLocale: string, toLocale: string, strings: Array<string> }>> {
  return page.evaluate(() => (window as any).creator.e2eTranslationRequests.map(options =>
    ({ fromLocale: options.fromLocale, toLocale: options.toLocale, strings: [].concat(options.strings).sort() })));
}
async function answerTranslationRequest(page, index: number) {
  await page.evaluate((i: number) => {
    const options = (window as any).creator.e2eTranslationRequests[i];
    options.callback(options.strings.map(s => "de: " + s));
  }, index);
}
// The Translation tab has no undo UI: the toolbar's Undo / Redo actions and the Ctrl+Z / Ctrl+Y
// shortcuts belong to the Designer tab (UndoRedoPlugin, affectedTab: "designer"). So the tests call
// the creator's API.
async function undo(page) {
  await page.evaluate(() => (window as any).creator.undo());
}
async function redo(page) {
  await page.evaluate(() => (window as any).creator.redo());
}
// The inline editor of a choice in the target pane; an untranslated one shows the source text, muted.
function getTargetChoiceEditor(page, questionName: string, text: string) {
  return page.locator(`.st-side-by-side__target [data-name=${questionName}] .svc-string-editor`).filter({ hasText: text });
}
// A dialog moves the focus to its first input (or to the cell it aims at) 100 ms after it shows,
// and Playwright's fill() types into whatever has the focus when its text arrives. The opening
// animation (0.25 s) ends after that timer: from then on the focus stays where a test puts it.
async function waitForDialogOpened(dialog) {
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toHaveClass(/sv-popup--enter/);
  await expect(dialog.locator(":focus")).toHaveCount(1);
}
// The phone size of screenshotTests/mobile-view.spec.ts. The mobile tab bar offers the Designer and
// the Preview only, so the tab is opened at the desktop width before the window gets narrow.
async function openSideBySideMobile(page) {
  await openSideBySideTranslation(page);
  await page.setViewportSize({ width: 375, height: 900 });
  await expect.poll(() => page.evaluate(() => (window as any).creator.isMobileView)).toBe(true);
}
async function typeIntoStringEditor(page, editor, text: string) {
  await editor.click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type(text);
  await page.keyboard.press("Control+Enter");
}

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(url);
  });

  test("layout: two ~50% panes, settings in the property grid, no strings grid", async ({ page }) => {
    await openSideBySideTranslation(page);
    await expect(page.locator(".st-strings")).toHaveCount(0);
    // The property grid hosts the view switcher and the language dropdowns.
    const sidebar = page.locator(".svc-side-bar");
    await expect(sidebar.locator(".spg-question[data-name=viewMode]")).toBeVisible();
    await expect(sidebar.locator(".spg-question[data-name=sourceLocale]")).toBeVisible();
    await expect(sidebar.locator(".spg-question[data-name=targetLocale]")).toBeVisible();
    const sourceBox = await page.locator(".st-side-by-side__source").boundingBox();
    const targetBox = await page.locator(".st-side-by-side__target").boundingBox();
    expect(Math.abs(sourceBox!.width - targetBox!.width)).toBeLessThanOrEqual(2);
    await expect(page.locator(".st-side-by-side__source").getByText("Question 1")).toBeVisible();
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1")).toBeVisible();
  });

  test("vertical orientation: the source pane above the target pane, each half the surface", async ({ page }) => {
    await setJSON(page, json);
    await setCreatorProp(page, "translationMode", "sideBySide");
    await setCreatorProp(page, "translationFormViewOrientation", "vertical");
    await getTabbedMenuItemByText(page, "Translation").click();
    await expect(page.locator(".st-side-by-side--vertical")).toBeVisible();
    const contentBox = (await page.locator(".st-side-by-side").boundingBox())!;
    const sourceBox = (await page.locator(".st-side-by-side__source").boundingBox())!;
    const targetBox = (await page.locator(".st-side-by-side__target").boundingBox())!;
    // Both panes are as wide as the surface and split its height.
    expect(Math.abs(sourceBox.width - contentBox.width)).toBeLessThanOrEqual(2);
    expect(Math.abs(targetBox.width - contentBox.width)).toBeLessThanOrEqual(2);
    expect(Math.abs(sourceBox.height - targetBox.height)).toBeLessThanOrEqual(2);
    // The source pane is the upper one; the target starts where it ends.
    expect(Math.abs(targetBox.y - (sourceBox.y + sourceBox.height))).toBeLessThanOrEqual(2);
    // Both panes work as they do in the horizontal arrangement.
    await expect(page.locator(".st-side-by-side__source").getByText("Question 1")).toBeVisible();
    await page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Frage 1 neu");
    await page.keyboard.press("Control+Enter");
    expect((await getJSON(page)).pages[0].elements[0].title.de).toEqual("Frage 1 neu");

    // No target language: the source pane, alone, takes the whole height.
    await page.locator(".svc-side-bar .spg-question[data-name=targetLocale]").getByRole("button", { name: "Clear" }).click();
    await expect(page.locator(".st-side-by-side__target")).toHaveCount(0);
    const fullBox = (await page.locator(".st-side-by-side__source").boundingBox())!;
    expect(Math.abs(fullBox.height - contentBox.height)).toBeLessThanOrEqual(2);
  });

  test("toolbar: pages dropdown holds real pages only; property grid dropdowns show default languages", async ({ page }) => {
    await openSideBySideTranslation(page);
    await expect(getBarItemByTitle(page, "All Pages")).toHaveCount(0);
    await expect(getBarItemByTitle(page, "page1")).toBeVisible();
    const sidebar = page.locator(".svc-side-bar");
    await expect(sidebar.locator(".spg-question[data-name=sourceLocale]")).toContainText("Default (English)");
    await expect(sidebar.locator(".spg-question[data-name=targetLocale]")).toContainText("Deutsch");
    await getBarItemByTitle(page, "page1").click();
    await expect(getListItemByText(page, "page2")).toBeVisible();
    await expect(getListItemByText(page, "Survey Strings")).toHaveCount(0);
    await expect(getListItemByText(page, "All Pages")).toHaveCount(0);
    await page.keyboard.press("Escape");
  });

  test("language dropdowns: the source lists the survey's languages, the target every language but the default one", async ({ page }) => {
    await openSideBySideTranslation(page);
    // German is the only translation the survey has, and it is the current target - the source
    // dropdown holds the default language alone.
    await openLocaleDropdown(page, "Source language");
    await expect(page.getByRole("option")).toHaveText(["Default (English)"]);
    await page.keyboard.press("Escape");
    // The target offers every language to start a translation - except the default one.
    await openLocaleDropdown(page, "Target language");
    await expect(page.getByRole("option", { name: "Default (English)" })).toHaveCount(0);
    await expect(page.getByRole("option", { name: "Deutsch" })).toBeVisible();
    await expect(page.getByRole("option", { name: "Italiano" })).toBeVisible();
    // Translating into Italian frees German as a source; a language the survey does not use
    // (French) is offered as a target only.
    await page.getByRole("option", { name: "Italiano" }).click();
    await openLocaleDropdown(page, "Source language");
    await expect(page.getByRole("option")).toHaveText(["Default (English)", "Deutsch"]);
    await page.keyboard.press("Escape");
  });

  test("target language dropdown: translation counts, and the languages with translations first", async ({ page }) => {
    await openSideBySideTranslation(page);
    await openLocaleDropdown(page, "Target language");
    // German is the only language the survey stores strings for - it shows its share of the
    // survey's used strings, and it opens the list.
    const options = page.getByRole("option");
    await expect(options.first()).toContainText("Deutsch");
    const deProgress = options.filter({ hasText: "Deutsch" }).locator(".svc-translation-locale-item__progress");
    await expect(deProgress).toHaveText(/^\d+ \/ \d+$/);
    // A language nothing is translated into shows no numbers at all.
    await expect(options.filter({ hasText: "Italiano" }).locator(".svc-translation-locale-item__progress")).toHaveCount(0);
    const before = await deProgress.textContent();
    await page.keyboard.press("Escape");
    // The collapsed dropdown keeps the plain language name - the counters belong to the list.
    const targetQuestion = page.locator(".svc-side-bar .spg-question[data-name=targetLocale]");
    await expect(targetQuestion.getByRole("combobox", { name: "Target language" })).toHaveValue("Deutsch");
    await expect(targetQuestion.locator(".svc-translation-locale-item__progress")).toBeHidden();

    // Translating one more of the survey's used strings is counted the next time the list opens.
    await getBarItemByTitle(page, "page1").click();
    await getListItemByText(page, "page2").click();
    await page.locator(".st-side-by-side__target .sv-string-editor").getByText("Question 4").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Frage 4");
    await page.keyboard.press("Control+Enter");
    expect((await getJSON(page)).pages[1].elements[0].title.de).toEqual("Frage 4");
    await openLocaleDropdown(page, "Target language");
    await expect(page.getByRole("option").filter({ hasText: "Deutsch" })
      .locator(".svc-translation-locale-item__progress")).not.toHaveText(before!);
    await page.keyboard.press("Escape");
  });

  test("clearing the target language hides the target pane and disables the translate action", async ({ page }) => {
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    await sidebar.locator(".spg-question[data-name=targetLocale]").getByRole("button", { name: "Clear" }).click();

    await expect(page.locator(".st-side-by-side__target")).toHaveCount(0);
    await expect(page.locator(".st-side-by-side--no-target")).toBeVisible();
    // The source pane, alone, takes the whole surface.
    const contentBox = await page.locator(".st-side-by-side").boundingBox();
    const sourceBox = await page.locator(".st-side-by-side__source").boundingBox();
    expect(Math.abs(sourceBox!.width - contentBox!.width)).toBeLessThanOrEqual(2);
    await expect(sidebar.getByRole("button", { name: "Translate manually" })).toBeDisabled();

    // Selecting a language again brings the pane back with its inline editors.
    await openLocaleDropdown(page, "Target language");
    await page.getByRole("option", { name: "Deutsch" }).click();
    await expect(page.locator(".st-side-by-side__target")).toBeVisible();
    const targetTitle = page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1");
    await targetTitle.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Frage 1 neu");
    await page.keyboard.press("Control+Enter");
    expect((await getJSON(page)).pages[0].elements[0].title.de).toEqual("Frage 1 neu");
  });

  test("side panel: the progress text, the buttons and the Clear all alert", async ({ page }) => {
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    // Plain text, not a link.
    const progress = sidebar.locator(".st-language-settings__progress");
    await expect(progress).toHaveText(/^\d+ of \d+ strings translated$/);
    await expect(sidebar.getByRole("button", { name: /strings translated/ })).toHaveCount(0);
    // Without a machine-translation handler there is no Autotranslate all.
    await expect(sidebar.getByRole("button", { name: "Auto-translate All" })).toHaveCount(0);
    const buttons = ["Translate manually", "Clear all", "Import from CSV", "Download as CSV"];
    const dropdownBox = await sidebar.locator(".spg-question[data-name=targetLocale]").boundingBox();
    for (const name of buttons) {
      const box = await sidebar.getByRole("button", { name: name }).boundingBox();
      // 48px buttons as wide as the editors above them.
      expect(box!.height).toBe(48);
      expect(Math.abs(box!.width - dropdownBox!.width)).toBeLessThanOrEqual(1);
    }
    await expect(sidebar.locator(".st-language-settings__caption")).toHaveText("Actions");

    // Cancelled - the language keeps its strings.
    await sidebar.getByRole("button", { name: "Clear all" }).click();
    const alert = page.locator(".svc-creator-confirm-dialog");
    await expect(alert).toBeVisible();
    await expect(alert.locator(".svc-creator-confirm-dialog__title")).toHaveText("Clear all translations?");
    await expect(alert.locator(".svc-creator-confirm-dialog__message")).toHaveText("You will not be able to restore it");
    await expect(alert.locator(".svc-creator-confirm-dialog__icon--danger")).toBeVisible();
    await alert.getByRole("button", { name: "Cancel" }).click();
    await expect(alert).toHaveCount(0);
    expect((await getJSON(page)).pages[0].elements[0].title.de).toEqual("Frage 1");

    // Applied - the language's texts are gone; it stays the one being translated, so the target
    // pane is still there and the progress starts over.
    await sidebar.getByRole("button", { name: "Clear all" }).click();
    await alert.getByRole("button", { name: "Clear" }).click();
    await expect(alert).toHaveCount(0);
    await expect(progress).toHaveText(/^0 of \d+ strings translated$/);
    await expect(sidebar.getByRole("button", { name: "Clear all" })).toBeDisabled();
    await expect(page.locator(".st-side-by-side__target")).toBeVisible();
    expect((await getJSON(page)).pages[0].elements[0].title.de).toBeUndefined();
  });

  test("Translate manually: the Untranslated strings dialog edits a row live, Done closes it", async ({ page }) => {
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    const before = await progress.textContent();
    await sidebar.getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("Untranslated strings");
    const box = await dialog.locator(".sv-popup__container").boundingBox();
    expect(Math.round(box!.width)).toBe(960);
    // The untranslated strings only: q1's title has a German text.
    const strings = dialog.locator(".st-translation-table__cell--string");
    await expect(strings.filter({ hasText: "Choices: Item 1" })).toHaveCount(1);
    await expect(dialog.locator(".st-translation-table__cell--source").filter({ hasText: "Question 1" })).toHaveCount(0);
    // The Source column is plain text; the Target cells are the editors.
    await expect(dialog.locator(".st-translation-table__cell--source textarea")).toHaveCount(0);
    const row = dialog.locator("tr").filter({ has: page.locator(".st-translation-table__cell--string", { hasText: "Choices: Item 1" }) });
    const target = row.locator(".st-translation-table__cell--target textarea");
    await target.click();
    await target.fill("Element 1");
    await page.keyboard.press("Tab");
    // Live: the counts move while the dialog is open, and the row stays.
    await expect(progress).not.toHaveText(before!);
    await expect(row).toHaveCount(1);
    await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator(".st-side-by-side__target").getByText("Element 1")).toBeVisible();
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });
  });

  test("Translate manually: with several pages the Untranslated strings dialog takes the full height and keeps it when a group collapses or expands", async ({ page }) => {
    await openSideBySideTranslation(page);
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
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

  test("Translate manually: with a single page the Untranslated strings dialog is sized by its content, up to the full height", async ({ page }) => {
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    const openDialog = async (elements: Array<any>) => {
      await setJSON(page, { locale: "de", pages: [{ name: "page1", elements }] });
      await setCreatorProp(page, "translationMode", "sideBySide");
      await getTabbedMenuItemByText(page, "Translation").click();
      await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
      await expect(dialog.locator(".st-translation-group--single")).toHaveCount(1);
      return getDialogGeometry(dialog);
    };
    const short = await openDialog([{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }]);
    expect(short.box.height).toBeLessThan(short.overlay.height / 2);
    expect(short.box.y).toBeGreaterThan(short.overlay.top);
    await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
    await expect(dialog).toHaveCount(0);

    const elements: Array<any> = [];
    for (let i = 1; i <= 40; i++) elements.push({ type: "text", name: "q" + i });
    const long = await openDialog(elements);
    expect(Math.round(long.box.y)).toBe(Math.round(long.overlay.top));
    expect(Math.round(long.box.height)).toBe(Math.round(long.overlay.height));
    // The table scrolls inside the dialog.
    const table = dialog.locator(".st-root-modern.st-translation-table");
    expect(await table.evaluate((el: HTMLElement) => el.scrollHeight > el.clientHeight)).toBe(true);
  });

  test("Auto-translate All: the button waits for the answer, which fills the target pane and the JSON, and one undo takes every text back", async ({ page }) => {
    await holdMachineTranslationRequests(page);
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    const button = sidebar.getByRole("button", { name: "Auto-translate All" });
    const target = page.locator(".st-side-by-side__target");
    // The used strings: q1's title (German already), q2's title (its name), two choices, q4's title.
    await expect(progress).toHaveText("1 of 5 strings translated");
    await expect(button).toBeEnabled();
    await button.click();
    // Pending: a second click would send the same strings again.
    await expect(button).toBeDisabled();
    expect(await getTranslationRequests(page)).toEqual([
      { fromLocale: "en", toLocale: "de", strings: ["Item 1", "Item 2", "Question 4", "q2"] }
    ]);

    await answerTranslationRequest(page, 0);
    await expect(target.locator(".sv-string-editor").getByText("de: Item 1")).toBeVisible();
    await expect(target.locator(".sv-string-editor").getByText("de: q2")).toBeVisible();
    await expect(progress).toHaveText("5 of 5 strings translated");
    // Nothing is left to translate.
    await expect(button).toBeDisabled();
    let resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });
    expect(resultJson.pages[0].elements[1].title).toEqual({ de: "de: q2" });
    expect(resultJson.pages[0].elements[1].choices).toEqual([
      { value: "Item 1", text: { de: "de: Item 1" } },
      { value: "Item 2", text: { de: "de: Item 2" } }
    ]);
    expect(resultJson.pages[1].elements[0].title).toEqual({ default: "Question 4", de: "de: Question 4" });

    // One undo step for the whole answer.
    await undo(page);
    await expect(progress).toHaveText("1 of 5 strings translated");
    await expect(target.locator(".sv-string-editor").getByText("de: Item 1")).toHaveCount(0);
    await expect(target.locator(".sv-string-editor").getByText("Item 1", { exact: true })).toBeVisible();
    await expect(button).toBeEnabled();
    resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });
    expect(resultJson.pages[0].elements[1].title).toBeUndefined();
    expect(resultJson.pages[0].elements[1].choices).toEqual(["Item 1", "Item 2"]);
    expect(resultJson.pages[1].elements[0].title).toBe("Question 4");
  });

  test("Auto-translate All: switching the target language while a request is pending releases the button, and the late answer stays out of the new language", async ({ page }) => {
    await holdMachineTranslationRequests(page);
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    const button = sidebar.getByRole("button", { name: "Auto-translate All" });
    await button.click();
    await expect(button).toBeDisabled();

    await openLocaleDropdown(page, "Target language");
    await page.getByRole("option", { name: "Italiano" }).click();
    await expect(page.locator(".svc-side-bar .spg-question[data-name=targetLocale]").getByRole("combobox", { name: "Target language" })).toHaveValue("Italiano");
    await expect(button).toBeEnabled();
    await expect(progress).toHaveText("0 of 5 strings translated");

    // The answer to the German request arrives after the switch.
    await answerTranslationRequest(page, 0);
    const resultJson = await getJSON(page);
    expect(JSON.stringify(resultJson)).not.toContain("\"it\"");
    // The texts go to the language they were requested for.
    expect(resultJson.pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "de: Item 1" } });
    // The answer is applied (the JSON above): the Italian pane and the counts show none of it.
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".sv-string-editor").getByText("Item 1", { exact: true })).toBeVisible();
    await expect(target.locator(".sv-string-editor").getByText(/^de: /)).toHaveCount(0);
    await expect(progress).toHaveText("0 of 5 strings translated");

    // The released button sends a request for the new language.
    await button.click();
    const requests = await getTranslationRequests(page);
    expect(requests).toHaveLength(2);
    expect(requests[1].toLocale).toBe("it");
  });

  test("undo and redo: an edit in the target pane goes back and comes again in the pane, the JSON and the progress text", async ({ page }) => {
    await openSideBySideTranslation(page);
    const progress = page.locator(".svc-side-bar .st-language-settings__progress");
    await expect(progress).toHaveText("1 of 5 strings translated");
    await typeIntoStringEditor(page, getTargetChoiceEditor(page, "q2", "Item 1").locator(".sv-string-editor"), "Element 1");
    await expect(progress).toHaveText("2 of 5 strings translated");
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });

    await undo(page);
    await expect(progress).toHaveText("1 of 5 strings translated");
    await expect(getTargetChoiceEditor(page, "q2", "Element 1")).toHaveCount(0);
    await expect(getTargetChoiceEditor(page, "q2", "Item 1")).toBeVisible();
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual("Item 1");

    await redo(page);
    await expect(progress).toHaveText("2 of 5 strings translated");
    await expect(getTargetChoiceEditor(page, "q2", "Element 1")).toBeVisible();
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });
  });

  test("undo and redo: an edit in the element strings dialog goes back in its open cell, and in the pane after it closes", async ({ page }) => {
    await openSideBySideTranslation(page);
    const progress = page.locator(".svc-side-bar .st-language-settings__progress");
    await page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state button").click();
    const dialog = getStringsDialog(page);
    await waitForDialogOpened(dialog);
    const targetCell = dialog.locator("table tr").filter({ hasText: "Choices: Item 1" }).locator("textarea").nth(1);
    await targetCell.fill("Element 1");
    await page.keyboard.press("Tab");
    await expect(progress).toHaveText("2 of 5 strings translated");
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });

    // The dialog is open: undo and redo reach its cell.
    await undo(page);
    await expect(targetCell).toHaveValue("");
    await expect(progress).toHaveText("1 of 5 strings translated");
    await redo(page);
    await expect(targetCell).toHaveValue("Element 1");
    await expect(progress).toHaveText("2 of 5 strings translated");
    await undo(page);
    await expect(targetCell).toHaveValue("");

    await closeStringsDialog(page);
    await expect(getTargetChoiceEditor(page, "q2", "Item 1")).toBeVisible();
    await expect(getTargetChoiceEditor(page, "q2", "Element 1")).toHaveCount(0);
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual("Item 1");
  });

  test("the muted look of a target string follows the texts written elsewhere: undo, Auto-translate All, the element strings dialog", async ({ page }) => {
    await holdMachineTranslationRequests(page);
    await openSideBySideTranslation(page);
    const untranslated = /svc-string-editor--untranslated/;
    // An edit in the pane, then its undo.
    await typeIntoStringEditor(page, getTargetChoiceEditor(page, "q2", "Item 1").locator(".sv-string-editor"), "Element 1");
    await expect(getTargetChoiceEditor(page, "q2", "Element 1")).not.toHaveClass(untranslated);
    await undo(page);
    await expect(getTargetChoiceEditor(page, "q2", "Item 1")).toHaveClass(untranslated);
    // The answer of Auto-translate All, then its undo.
    await page.locator(".svc-side-bar").getByRole("button", { name: "Auto-translate All" }).click();
    await answerTranslationRequest(page, 0);
    await expect(getTargetChoiceEditor(page, "q2", "de: Item 2")).not.toHaveClass(untranslated);
    await undo(page);
    await expect(getTargetChoiceEditor(page, "q2", "de: Item 2")).toHaveCount(0);
    await expect(getTargetChoiceEditor(page, "q2", "Item 2")).toHaveClass(untranslated);
    // An edit in the element strings dialog.
    await page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state button").click();
    await waitForDialogOpened(getStringsDialog(page));
    await getStringsDialog(page).locator("table tr").filter({ hasText: "Choices: Item 2" }).locator("textarea").nth(1).fill("Element 2");
    await page.keyboard.press("Tab");
    await closeStringsDialog(page);
    await expect(getTargetChoiceEditor(page, "q2", "Element 2")).not.toHaveClass(untranslated);
  });

  test("undo after Clear all brings the texts back and enables Clear all again", async ({ page }) => {
    await openSideBySideTranslation(page);
    const sidebar = page.locator(".svc-side-bar");
    const progress = sidebar.locator(".st-language-settings__progress");
    const clearAll = sidebar.getByRole("button", { name: "Clear all" });
    const targetTitle = page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1");
    await clearAll.click();
    await page.locator(".svc-creator-confirm-dialog").getByRole("button", { name: "Clear" }).click();
    await expect(clearAll).toBeDisabled();
    await expect(targetTitle).toHaveCount(0);

    await undo(page);
    await expect(targetTitle).toBeVisible();
    await expect(progress).toHaveText("1 of 5 strings translated");
    await expect(clearAll).toBeEnabled();
    expect((await getJSON(page)).pages[0].elements[0].title).toEqual({ default: "Question 1", de: "Frage 1" });
  });

  test("translate action from the keyboard: Tab reaches it, Enter and Space open the element strings dialog, Escape closes it", async ({ page }) => {
    await openSideBySideTranslation(page);
    const target = page.locator(".st-side-by-side__target");
    const action = target.locator("[data-name=q2] .svc-translation-state button");
    const dialog = getStringsDialog(page);
    for (const key of ["Enter", "Space"]) {
      // The question's title editor comes right before its translate action in the Tab order.
      await target.locator("[data-name=q2] .sv-title-actions__title .sv-string-editor").focus();
      await page.keyboard.press("Tab");
      await expect(action).toBeFocused();
      await page.keyboard.press(key);
      await expect(dialog, key).toBeVisible();
      await expect(dialog.locator(".sv-popup__body-header")).toHaveText("q2");
      // The dialog moves the focus inside (to the first untranslated target cell) once it is shown;
      // Escape is handled there.
      await expect(dialog.locator(":focus")).toHaveCount(1);
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
    }
  });

  test("translate action from the keyboard: closing the element strings dialog gives the focus back to the action", async ({ page }) => {
    await openSideBySideTranslation(page);
    const target = page.locator(".st-side-by-side__target");
    const action = target.locator("[data-name=q2] .svc-translation-state button");
    const dialog = getStringsDialog(page);
    await target.locator("[data-name=q2] .sv-title-actions__title .sv-string-editor").focus();
    await page.keyboard.press("Tab");
    await expect(action).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog.locator(":focus")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(action).toBeFocused();
    // Done gives it back as well.
    await page.keyboard.press("Enter");
    await expect(dialog.locator(":focus")).toHaveCount(1);
    await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(action).toBeFocused();
  });

  // With no closing animation (reduced motion, the mobile overlay) the popup gives the focus back to
  // the dialog's own cell while that is still in the page; the dialog is removed right afterwards.
  test("translate action from the keyboard, with reduced motion: closing the element strings dialog gives the focus back to the action", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    try {
      await openSideBySideTranslation(page);
      const target = page.locator(".st-side-by-side__target");
      const action = target.locator("[data-name=q2] .svc-translation-state button");
      const dialog = getStringsDialog(page);
      await action.focus();
      await page.keyboard.press("Enter");
      await expect(dialog.locator(":focus")).toHaveCount(1);
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(action).toBeFocused();
    } finally {
      await page.emulateMedia({ reducedMotion: "no-preference" });
    }
  });

  // A regression guard: survey-core's popup already gives the focus back here, since this dialog
  // focuses its first cell only after the popup has recorded where the focus was.
  test("Translate manually from the keyboard: closing the Untranslated strings dialog gives the focus back to the button", async ({ page }) => {
    await openSideBySideTranslation(page);
    const button = page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" });
    const dialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await button.focus();
    await page.keyboard.press("Enter");
    await waitForDialogOpened(dialog);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
    // Done gives it back as well.
    await page.keyboard.press("Enter");
    await waitForDialogOpened(dialog);
    await dialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
  });

  test("mobile view: the panes stay side by side, and the element strings dialog opens as an overlay that edits the JSON", async ({ page }) => {
    await openSideBySideMobile(page);
    await expect(page.locator(".svc-side-bar__container")).toBeHidden();
    // The panes keep their horizontal arrangement: each takes half of the width.
    await expect(async () => {
      const content = (await page.locator(".st-side-by-side").boundingBox())!;
      const source = (await page.locator(".st-side-by-side__source").boundingBox())!;
      const target = (await page.locator(".st-side-by-side__target").boundingBox())!;
      expect(Math.round(content.width)).toBe(375);
      expect(Math.abs(source.width - content.width / 2)).toBeLessThanOrEqual(1);
      expect(Math.abs(target.width - content.width / 2)).toBeLessThanOrEqual(1);
      expect(Math.round(target.x)).toBe(Math.round(source.x + source.width));
      expect(Math.round(target.y)).toBe(Math.round(source.y));
    }).toPass();

    // The element strings dialog: an overlay over the whole width.
    await page.locator(".st-side-by-side__target [data-name=q2] .svc-translation-state button").click();
    const stringsDialog = getStringsDialog(page);
    await expect(stringsDialog).toHaveClass(/sv-popup--modal-overlay/);
    await waitForDialogOpened(stringsDialog);
    expect(Math.round((await stringsDialog.locator(".sv-popup__container").boundingBox())!.width)).toBe(375);
    await stringsDialog.locator("table tr").filter({ hasText: "Choices: Item 1" }).locator("textarea").nth(1).fill("Element 1");
    await page.keyboard.press("Tab");
    await closeStringsDialog(page);
    expect((await getJSON(page)).pages[0].elements[1].choices[0]).toEqual({ value: "Item 1", text: { de: "Element 1" } });
  });

  test("mobile view: the Untranslated strings dialog opens as an overlay, and a target cell edits the JSON", async ({ page }) => {
    await openSideBySideMobile(page);
    // The side panel has no button of its own in the mobile view (the tab adds no footer actions):
    // it is opened through the API, as a flyout.
    await page.evaluate(() => (window as any).creator.sidebar.expandSidebar());
    await expect(page.locator(".svc-side-bar--mobile .svc-side-bar__container")).toBeVisible();
    await page.locator(".svc-side-bar").getByRole("button", { name: "Translate manually" }).click();
    const untranslatedDialog = page.locator(".sv-popup.st-untranslated-strings-dialog");
    await expect(untranslatedDialog).toHaveClass(/sv-popup--modal-overlay/);
    await waitForDialogOpened(untranslatedDialog);
    expect(Math.round((await untranslatedDialog.locator(".sv-popup__container").boundingBox())!.width)).toBe(375);
    const row = untranslatedDialog.locator("tr").filter({ has: page.locator(".st-translation-table__cell--string", { hasText: "Choices: Item 2" }) });
    await row.locator(".st-translation-table__cell--target textarea").fill("Element 2");
    await page.keyboard.press("Tab");
    await untranslatedDialog.locator(".sv-popup__body-footer").getByRole("button", { name: "Done" }).click();
    await expect(untranslatedDialog).toHaveCount(0);
    expect((await getJSON(page)).pages[0].elements[1].choices[1]).toEqual({ value: "Item 2", text: { de: "Element 2" } });
  });

  test("inline edit in target pane updates the JSON translation; source pane unchanged", async ({ page }) => {
    await openSideBySideTranslation(page);
    const targetTitle = page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1");
    await targetTitle.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Frage 1 neu");
    await page.keyboard.press("Control+Enter");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].title.de).toEqual("Frage 1 neu");
    expect(resultJson.pages[0].elements[0].title.default).toEqual("Question 1");
    await expect(page.locator(".st-side-by-side__source").getByText("Question 1")).toBeVisible();
  });

  test("source pane is read-only", async ({ page }) => {
    await openSideBySideTranslation(page);
    // The target pane renders inline string editors; the source pane suppresses them entirely.
    await expect(page.locator(".st-side-by-side__target .svc-string-editor .sv-string-editor").filter({ visible: true }).first()).toBeVisible();
    await expect(page.locator(".st-side-by-side__source .svc-string-editor")).toHaveCount(0);
    await expect(page.locator(".st-side-by-side__source .sv-string-editor")).toHaveCount(0);
  });

  test("survey title and description are shown on the first page only", async ({ page }) => {
    await setJSON(page, {
      title: { default: "Survey title", de: "Umfragetitel" },
      description: "Survey description",
      ...json
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    await expect(page.locator(".st-side-by-side__source").getByText("Survey title")).toBeVisible();
    await expect(page.locator(".st-side-by-side__source").getByText("Survey description")).toBeVisible();
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Umfragetitel")).toBeVisible();

    await getBarItemByTitle(page, "page1").click();
    await getListItemByText(page, "page2").click();
    await expect(page.locator(".st-side-by-side__source").getByText("Question 4")).toBeVisible();
    await expect(page.locator(".st-side-by-side__source").getByText("Survey title")).toHaveCount(0);
    await expect(page.locator(".st-side-by-side__source").getByText("Survey description")).toHaveCount(0);
    await expect(page.locator(".st-side-by-side__target").getByText("Umfragetitel")).toHaveCount(0);

    await getBarItemByTitle(page, "page2").click();
    await getListItemByText(page, "page1").click();
    await expect(page.locator(".st-side-by-side__source").getByText("Survey title")).toBeVisible();
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Umfragetitel")).toBeVisible();
  });

  test("page dropdown switches both panes", async ({ page }) => {
    await openSideBySideTranslation(page);
    await getBarItemByTitle(page, "page1").click();
    await getListItemByText(page, "page2").click();
    await expect(page.locator(".st-side-by-side__source").getByText("Question 4")).toBeVisible();
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Question 4")).toBeVisible();
  });

  test("signature pad placeholder is editable in the target pane", async ({ page }) => {
    await setJSON(page, {
      locale: "de",
      elements: [{ type: "signaturepad", name: "q1" }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    // The source pane shows the placeholder as plain text.
    await expect(page.locator(".st-side-by-side__source .sjs_sp_placeholder").getByText("Sign here")).toBeVisible();
    await expect(page.locator(".st-side-by-side__source .sjs_sp_placeholder .sv-string-editor")).toHaveCount(0);

    // The placeholder overlay is click-through in the default theme (pointer-events: none);
    // the target pane re-enables it, so the click below reaches the string editor.
    // "Bitte hier signieren" on purpose: the built-in German default is "Hier unterschreiben",
    // and typing a text equal to the locale default is treated as "no change" and not stored.
    const placeholder = page.locator(".st-side-by-side__target .sjs_sp_placeholder .sv-string-editor");
    await placeholder.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Bitte hier signieren");
    await page.keyboard.press("Control+Enter");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].placeholder.de).toEqual("Bitte hier signieren");
    await expect(page.locator(".st-side-by-side__target .sjs_sp_placeholder").getByText("Bitte hier signieren")).toBeVisible();
  });

  test("element state indicator flips to translated after typing into an inline editor", async ({ page }) => {
    // A single page keeps the survey header visible while typing. Every element's indicator
    // covers its own strings only, so each flips exactly on its own translation.
    await setJSON(page, {
      locale: "de",
      title: "Survey title",
      pages: [
        {
          name: "page1",
          title: "Page 1 title",
          elements: [
            { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
            { type: "text", name: "q2" },
            { type: "text", name: "q3", title: "Question 3" }
          ]
        }
      ]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const target = page.locator(".st-side-by-side__target");
    // q1 is translated into German, q3 is untranslated. q2 stores no string of its own and is
    // untranslated as well: a question is displayed - and translated - by its title, the name
    // fallback of a title-less one included, so it always has that one string to translate.
    await expect(target.locator("[data-name=q1] .svc-translation-state--translated")).toBeVisible();
    await expect(target.locator("[data-name=q2] .svc-translation-state--untranslated")).toHaveText("0/1");
    await expect(target.locator("[data-name=q3] .svc-translation-state--untranslated")).toBeVisible();
    await expect(target.locator(".sd-page__title .svc-translation-state--untranslated")).toBeVisible();
    await expect(target.locator(".sd-header__text .svc-translation-state--untranslated")).toBeVisible();

    const type = async (locator, text: string) => {
      await locator.click();
      await page.keyboard.press("Control+a");
      await page.keyboard.type(text);
      await page.keyboard.press("Control+Enter");
    };
    await type(target.locator("[data-name=q3] .sv-string-editor").getByText("Question 3"), "Frage 3");
    await expect(target.locator("[data-name=q3] .svc-translation-state--translated")).toBeVisible();
    // The question states do not roll up - the page and survey indicators are unchanged.
    await expect(target.locator(".sd-page__title .svc-translation-state--untranslated")).toBeVisible();
    await expect(target.locator(".sd-header__text .svc-translation-state--untranslated")).toBeVisible();

    // Typing the page title translation flips the page indicator.
    await type(target.locator(".sd-page__title .sv-string-editor").getByText("Page 1 title"), "Seite 1");
    await expect(target.locator(".sd-page__title .svc-translation-state--translated")).toBeVisible();

    // Typing the survey title translation flips the survey indicator.
    await type(target.locator(".sd-header__text .sv-string-editor").getByText("Survey title"), "Umfragetitel");
    await expect(target.locator(".sd-header__text .svc-translation-state--translated")).toBeVisible();
  });

  test("translate action: the language icon, translated/total, the language icon with a check", async ({ page }) => {
    await setJSON(page, {
      locale: "de",
      pages: [{
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
          {
            type: "radiogroup", name: "q2", title: { default: "Question 2", de: "Frage 2" },
            choices: [{ value: "a", text: { default: "Apple", de: "Apfel" } }, { value: "b", text: "Banana" }]
          }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const target = page.locator(".st-side-by-side__target");
    // Nothing to translate - the page has no title: the language icon alone.
    const none = target.locator(".sd-page__title .svc-translation-state--none button");
    await expect(none).toBeVisible();
    await expect(none.locator("svg")).toHaveCount(1);
    await expect(none.locator(".sd-action__title")).toHaveCount(0);
    // Some strings untranslated: translated/total and no icon.
    const progress = target.locator("[data-name=q2] .svc-translation-state--untranslated button");
    await expect(progress).toHaveText("2/3");
    await expect(progress.locator("svg")).toHaveCount(0);
    // All translated: the language icon and the check.
    const done = target.locator("[data-name=q1] .svc-translation-state--translated button");
    await expect(done.locator("svg")).toHaveCount(2);
    await expect(done.locator(".sd-action__title")).toHaveCount(0);
    // The untranslated choice shows the source text muted; translating it completes the question.
    const banana = target.locator("[data-name=q2] .svc-string-editor").filter({ hasText: "Banana" });
    await expect(banana).toHaveClass(/svc-string-editor--untranslated/);
    await banana.locator(".sv-string-editor").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Banane");
    await page.keyboard.press("Control+Enter");
    await expect(target.locator("[data-name=q2] .svc-string-editor").filter({ hasText: "Banane" })).not.toHaveClass(/svc-string-editor--untranslated/);
    await expect(target.locator("[data-name=q2] .svc-translation-state--translated button svg")).toHaveCount(2);
    // The action sits 16px from the top and the right edge of the question's frame.
    const card = (await target.locator(".sd-question[data-name=q2]").boundingBox())!;
    const action = (await target.locator("[data-name=q2] .svc-translation-state button").boundingBox())!;
    expect(Math.abs(action.y - card.y - 16)).toBeLessThanOrEqual(1);
    expect(Math.abs(card.x + card.width - (action.x + action.width) - 16)).toBeLessThanOrEqual(1);
  });

  test("translate actions: one column per frame inside panels; titles and descriptions keep 24px from the action", async ({ page }) => {
    const description = "A description that is long enough to wrap onto a second line in the pane, and then onto a third one.";
    await setJSON(page, {
      locale: "de",
      title: { default: "Customer Experience Survey", de: "Umfrage zur Kundenerfahrung und zur Zufriedenheit mit dem Produkt" },
      description: { default: description, de: description },
      pages: [{
        name: "page1",
        elements: [
          {
            type: "panel", name: "outer", title: { default: "Company details", de: "Firmendetails" }, description,
            elements: [
              { type: "text", name: "q1", title: { default: "Company name", de: "Firmenname" }, description },
              {
                type: "panel", name: "inner", title: "Inner panel", description,
                elements: [{ type: "text", name: "q2", title: "Inner question" }]
              },
              {
                type: "paneldynamic", name: "dyn", title: "Dynamic panel", panelCount: 1,
                templateElements: [{ type: "text", name: "q3", title: "Template question", description }]
              }
            ]
          }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".svc-translation-state")).toHaveCount(8);
    const getGeometry = () => getActionGeometry(page);
    // The widths are published in the equalizer's pass, after the first render.
    await expect.poll(async () => (await getGeometry()).filter(item => item.title.indexOf("Template question") === 0)[0].descriptionGap).toBe(24);
    const geometry = await getGeometry();
    const byTitle = (text: string) => geometry.filter(item => item.title.indexOf(text) === 0)[0];
    // The outer panel and the question inside it: one column, 16px from the panel's frame.
    expect(byTitle("Firmendetails").toFrame).toBe(16);
    expect(byTitle("Firmenname").toFrame).toBe(16);
    // A nested panel and a dynamic panel have frames of their own: their actions, and those of the
    // questions inside them, end 16px from that frame.
    expect(byTitle("Inner panel").toFrame).toBe(16);
    expect(byTitle("Inner question").toFrame).toBe(16);
    expect(byTitle("Dynamic panel").toFrame).toBe(16);
    expect(byTitle("Template question").toFrame).toBe(16);
    // The long survey title wraps 24px before the action.
    expect(byTitle("Umfrage").titleGap).toBe(24);
    // Every description - survey header, panels, questions - ends 24px before the action column.
    ["Umfrage", "Firmendetails", "Firmenname", "Inner panel", "Template question"].forEach(text => {
      expect(byTitle(text).descriptionGap, text).toBe(24);
    });
    // The source pane has no actions: its descriptions keep the full width.
    const sourcePadding = await page.locator(".st-side-by-side__source .sd-panel__description").first()
      .evaluate((node: HTMLElement) => getComputedStyle(node).paddingRight);
    expect(sourcePadding).toBe("0px");
    // The rows stay paired although the target description wraps earlier.
    const sourceBox = (await page.locator(".st-side-by-side__source .sd-panel__description").first().boundingBox())!;
    const targetBox = (await target.locator(".sd-panel__description").first().boundingBox())!;
    expect(Math.round(sourceBox.y)).toBe(Math.round(targetBox.y));
    expect(Math.round(sourceBox.height)).toBe(Math.round(targetBox.height));
  });

  test("translate actions: a question that shares its row keeps its action inside; once the row wraps, it joins the panel's column", async ({ page }) => {
    const description = "A description that is long enough to wrap onto a second line in the pane.";
    await setJSON(page, {
      locale: "de",
      pages: [{
        name: "page1",
        elements: [{
          type: "panel", name: "outer", title: { default: "Company details", de: "Firmendetails" },
          elements: [
            { type: "text", name: "q1", title: { default: "Left question", de: "Linke Frage" }, description },
            { type: "text", name: "q2", title: { default: "Right question", de: "Rechte Frage" }, description, startWithNewLine: false }
          ]
        }]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    // 1920 wide: the two questions sit side by side. The left one's action keeps to its own edge,
    // beside the right question; its description still keeps 24px from it.
    await expect.poll(async () => findByTitle(await getActionGeometry(page), "Linke Frage").descriptionGap).toBe(24);
    let geometry = await getActionGeometry(page);
    expect(findByTitle(geometry, "Linke Frage").toFrame).toBeGreaterThan(100);
    expect(findByTitle(geometry, "Rechte Frage").toFrame).toBe(16);
    expect(findByTitle(geometry, "Firmendetails").toFrame).toBe(16);
    // A narrower pane: the row wraps, the left question spans the line and its action joins the column.
    await page.setViewportSize({ width: 1300, height: 1080 });
    await expect.poll(async () => findByTitle(await getActionGeometry(page), "Linke Frage").toFrame).toBe(16);
    geometry = await getActionGeometry(page);
    expect(findByTitle(geometry, "Rechte Frage").toFrame).toBe(16);
    expect(findByTitle(geometry, "Linke Frage").descriptionGap).toBe(24);
  });

  test("translate actions: the survey description keeps its 24px after the first page comes back", async ({ page }) => {
    const description = "A survey description that is long enough to wrap onto a second line in the pane, and then onto a third one.";
    await setJSON(page, {
      locale: "de",
      title: { default: "Customer Experience Survey", de: "Umfrage zur Kundenerfahrung" },
      description: { default: description, de: description },
      pages: [
        { name: "page1", elements: [{ type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } }] },
        { name: "page2", elements: [{ type: "text", name: "q2", title: { default: "Question 2", de: "Frage 2" } }] }
      ]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    await expect.poll(async () => findByTitle(await getActionGeometry(page), "Umfrage").descriptionGap).toBe(24);
    // The survey header shows on the first page only: switching away and back rebuilds it.
    const selectPage = (name: string) => page.evaluate((pageName) => {
      (window as any).creator.getPlugin("translation").model.selectedPageName = pageName;
    }, name);
    await selectPage("page2");
    await expect(page.locator(".st-side-by-side__target .sd-header__text")).toHaveCount(0);
    await selectPage("page1");
    await expect.poll(async () => findByTitle(await getActionGeometry(page), "Umfrage")?.descriptionGap).toBe(24);
    // The header rows of the two panes are paired again.
    const sourceBox = (await page.locator(".st-side-by-side__source .sd-header__text .sd-description").boundingBox())!;
    const targetBox = (await page.locator(".st-side-by-side__target .sd-header__text .sd-description").boundingBox())!;
    expect(Math.round(sourceBox.y)).toBe(Math.round(targetBox.y));
    expect(Math.round(sourceBox.height)).toBe(Math.round(targetBox.height));
  });

  test("translate actions: a right-to-left target language mirrors the column and the gaps", async ({ page }) => {
    const description = "A description that is long enough to wrap onto a second line in the pane, and then onto a third one.";
    await setJSON(page, {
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
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    await page.evaluate(() => { (window as any).creator.getPlugin("translation").model.targetLocale = "ar"; });
    await expect.poll(async () => findByTitle(await getActionGeometry(page), "Company name")?.descriptionGap).toBe(24);
    const geometry = await getActionGeometry(page);
    expect(findByTitle(geometry, "Company details").toFrame).toBe(16);
    expect(findByTitle(geometry, "Company name").toFrame).toBe(16);
    ["Customer Experience Survey", "Company details", "Company name"].forEach(text => {
      expect(findByTitle(geometry, text).descriptionGap, text).toBe(24);
    });
  });

  test("translate actions: a question with its title on the left keeps the action off the input", async ({ page }) => {
    await setJSON(page, {
      locale: "de",
      pages: [{
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: "Top question", de: "Obere Frage" }, titleLocation: "left" },
          {
            type: "panel", name: "outer", title: { default: "Company details", de: "Firmendetails" },
            elements: [{ type: "text", name: "q2", title: { default: "Nested question", de: "Innere Frage" }, titleLocation: "left" }]
          }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const target = page.locator(".st-side-by-side__target");
    for (const name of ["q1", "q2"]) {
      const action = (await target.locator(`[data-name=${name}] .svc-translation-state`).boundingBox())!;
      const input = (await target.locator(`[data-name=${name}] input`).boundingBox())!;
      expect(input.x - (action.x + action.width), name).toBeGreaterThanOrEqual(24);
    }
  });

  test("language dropdowns: the items end 12px after the count, and the selected item's count is the name's colour", async ({ page }) => {
    await openSideBySideTranslation(page);
    for (const title of ["Target language", "Source language"]) {
      await openLocaleDropdown(page, title);
      // The popup root has no box of its own: the visible item is what tells the open list.
      const selected = page.locator(".sv-popup.svc-translation-locale-popup .sd-selectlist__item--selected").filter({ visible: true });
      await expect(selected).toHaveCount(1);
      await expect(selected.locator(".sd-selectlist__item-body")).toHaveCSS("padding-right", "12px");
      await expect(selected.locator(".sd-selectlist__item-body")).toHaveCSS("padding-left", "12px");
      if (title === "Target language") {
        const name = await selected.locator(".svc-translation-locale-item__name").evaluate((node: HTMLElement) => getComputedStyle(node).color);
        await expect(selected.locator(".svc-translation-locale-item__progress")).toHaveCSS("color", name);
        const itemBox = (await selected.boundingBox())!;
        const countBox = (await selected.locator(".svc-translation-locale-item__progress").boundingBox())!;
        expect(Math.round(itemBox.x + itemBox.width - (countBox.x + countBox.width))).toBe(12);
      }
      await page.keyboard.press("Escape");
      await expect(selected).toHaveCount(0);
    }
  });

  test("the cards of a row pair end at the same line when the source text is much longer", async ({ page }) => {
    const longTitle = "What can we do to make your experience with our product, its documentation, its support " +
      "and its pricing more satisfying, and what would you change first if you could change only one thing?";
    await setJSON(page, {
      locale: "de",
      pages: [{
        name: "page1",
        elements: [
          { type: "text", name: "q1", title: { default: longTitle, de: "Was sollen wir verbessern?" } },
          { type: "text", name: "q2", title: { default: "Short", de: "Kurz" }, startWithNewLine: false },
          { type: "text", name: "q3", title: { default: "Question 3", de: "Frage 3" } }
        ]
      }]
    });
    await setCreatorProp(page, "translationMode", "sideBySide");
    await getTabbedMenuItemByText(page, "Translation").click();
    const source = page.locator(".st-side-by-side__source");
    const target = page.locator(".st-side-by-side__target");
    await expect(target.locator(".sd-question[data-name=q3]")).toBeVisible();
    const getBottom = async (pane, name: string) => {
      const paneBox = (await pane.boundingBox())!;
      const box = (await pane.locator(".sd-question[data-name=" + name + "]").boundingBox())!;
      return box.y + box.height - paneBox.y;
    };
    // The source card is the taller one; the target card stretches to it - and so do the cards
    // sharing the row, which line up with their own counterparts.
    await expect(async () => {
      for (const name of ["q1", "q2", "q3"]) {
        expect(Math.abs(await getBottom(source, name) - await getBottom(target, name))).toBeLessThanOrEqual(1);
      }
      const q1Target = (await target.locator(".sd-question[data-name=q1] .sd-question__title").boundingBox())!;
      const q1Source = (await source.locator(".sd-question[data-name=q1] .sd-question__title").boundingBox())!;
      expect(q1Source.height).toBeGreaterThan(q1Target.height);
    }).toPass();
  });

  test("target locale switch re-renders target pane strings", { tag: "@fresh-page" }, async ({ page }) => {
    // Keep the locale dropdowns short so every item is rendered in the popup list.
    await page.evaluate(() => {
      (window as any).Survey.surveyLocalization.supportedLocales = ["de", "it"];
    });
    await openSideBySideTranslation(page);
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1")).toBeVisible();
    await openLocaleDropdown(page, "Target language");
    await page.getByRole("option", { name: "Italiano" }).click();
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Frage 1")).toHaveCount(0);
    await expect(page.locator(".st-side-by-side__target .sv-string-editor").getByText("Question 1")).toBeVisible();

    const targetTitle = page.locator(".st-side-by-side__target .sv-string-editor").getByText("Question 1");
    await targetTitle.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Question 1 it");
    await page.keyboard.press("Control+Enter");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].title.it).toEqual("Question 1 it");
    expect(resultJson.pages[0].elements[0].title.de).toEqual("Frage 1");
    // The survey locale is the initial hint of the target language, never written back.
    expect(resultJson.locale).toEqual("de");
  });
});

const choicesJson = {
  locale: "de",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        {
          type: "dropdown", name: "q5",
          choices: [{ value: "A", text: "AA" }, "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"]
        },
        { type: "tagbox", name: "q6", choices: ["t1", "t2"] },
        {
          type: "matrixdropdown",
          name: "q3",
          columns: [{ name: "col1", cellType: "dropdown", title: "Column 1", choices: [{ value: "A", text: "AA" }, "B"] }],
          rows: [{ value: "row1", text: "Row 1" }]
        }
      ]
    }
  ]
};

async function openSideBySideWithChoices(page) {
  await setJSON(page, choicesJson);
  await setCreatorProp(page, "translationMode", "sideBySide");
  await getTabbedMenuItemByText(page, "Translation").click();
  await expect(page.locator(".st-side-by-side__source")).toBeVisible();
  await expect(page.locator(".st-side-by-side__target")).toBeVisible();
}

test.describe(title + " choices", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(url);
  });

  test("dropdown and tagbox choices render as flattened lists in both panes; show more expands both", async ({ page }) => {
    await openSideBySideWithChoices(page);
    const sourceChoices = page.locator(".st-side-by-side__source [data-name=q5] .svc-question__dropdown-choice");
    const targetChoices = page.locator(".st-side-by-side__target [data-name=q5] .svc-question__dropdown-choice");
    // 12 choices collapse to maxVisibleChoices (10) in both panes.
    await expect(sourceChoices).toHaveCount(10);
    await expect(targetChoices).toHaveCount(10);
    await expect(page.locator(".st-side-by-side__source [data-name=q6] .svc-question__dropdown-choice")).toHaveCount(2);
    await expect(page.locator(".st-side-by-side__target [data-name=q6] .svc-question__dropdown-choice")).toHaveCount(2);

    // Expanding the list in the target pane expands the source pane too - the rows stay aligned.
    await page.locator(".st-side-by-side__target [data-name=q5]").getByRole("button", { name: "Show more" }).click();
    await expect(targetChoices).toHaveCount(12);
    await expect(sourceChoices).toHaveCount(12);
    await page.locator(".st-side-by-side__target [data-name=q5]").getByRole("button", { name: "Show less" }).click();
    await expect(targetChoices).toHaveCount(10);
    await expect(sourceChoices).toHaveCount(10);
  });

  test("editing a dropdown choice in the target pane updates the JSON translation; source pane read-only", async ({ page }) => {
    await openSideBySideWithChoices(page);
    // The source pane renders the same list without string editors.
    await expect(page.locator(".st-side-by-side__source [data-name=q5]").getByText("AA")).toBeVisible();
    await expect(page.locator(".st-side-by-side__source [data-name=q5] .svc-string-editor")).toHaveCount(0);

    const targetChoice = page.locator(".st-side-by-side__target [data-name=q5] .sv-string-editor").getByText("AA");
    await targetChoice.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("AA de");
    await page.keyboard.press("Control+Enter");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[1].choices[0].text.de).toEqual("AA de");
    expect(resultJson.pages[0].elements[1].choices[0].text.default).toEqual("AA");
    await expect(page.locator(".st-side-by-side__source [data-name=q5]").getByText("AA", { exact: true })).toBeVisible();
  });

  test("question strings dialog: title bar, Used / All Strings switch, three columns, target edit updates the column choice translation", async ({ page }) => {
    await openSideBySideWithChoices(page);
    // The panes render lazily - scroll the matrix into the view before using its title action.
    // The panes share one scroll container in the horizontal arrangement.
    await page.locator(".st-side-by-side").evaluate(el => { el.scrollTop = el.scrollHeight; });
    await page.locator(".st-side-by-side__target [data-name=q3] .svc-translation-state").click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    // The title bar: the element title and the close button.
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("q3");
    await expect(dialog.locator(".sv-popup__close-button")).toBeVisible();

    // Used Strings is the default, so empty strings (the matrix has no description) are hidden.
    await expect(getStringsFilterRadio(page, "Used Strings")).toBeChecked();
    await expect(getStringsFilterRadio(page, "All Strings")).not.toBeChecked();
    await expect(dialog.locator("table tr").filter({ hasText: "Question description" })).toHaveCount(0);

    // One header row: String, then the two languages the columns edit. No Question column.
    await expect(dialog.locator("table thead")).toHaveCount(1);
    await expect(dialog.locator("table thead th:visible")).toHaveText(["String", "Source: Default (English)", "Target: Deutsch"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code

    // The col1 "A" choice row: the string name, its source text and the target editor.
    const choiceRow = dialog.locator("table tr").filter({ hasText: "Choices" }).first();
    await expect(choiceRow.locator("textarea")).toHaveCount(2);
    await expect(choiceRow.locator("textarea").nth(0)).toHaveValue("AA");
    await choiceRow.locator("textarea").nth(1).fill("AA de");
    await page.keyboard.press("Tab");

    // Switching to All Strings adds the empty strings.
    await getStringsFilterItem(page, "All Strings").click();
    await expect(getStringsFilterRadio(page, "All Strings")).toBeChecked();
    await expect(dialog.locator("table tr").filter({ hasText: "Question description" }).first()).toBeVisible();
    // The switch is a radio group for the keyboard: an arrow key goes back to Used Strings.
    await getStringsFilterRadio(page, "All Strings").focus();
    await page.keyboard.press("ArrowLeft");
    await expect(getStringsFilterRadio(page, "Used Strings")).toBeChecked();
    await expect(dialog.locator("table tr").filter({ hasText: "Question description" })).toHaveCount(0);

    // The edits apply immediately - the footer holds a single Done.
    await expect(dialog.locator(".sv-popup__body-footer button")).toHaveCount(1);
    await expect(dialog.locator(".sv-popup__body-footer button")).toHaveText("Done");
    await closeStringsDialog(page);
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[3].columns[0].choices[0].text.de).toEqual("AA de");
    expect(resultJson.pages[0].elements[3].columns[0].choices[0].text.default).toEqual("AA");
  });

  test("question strings dialog: edits the title translation and opens the next element on its own", async ({ page }) => {
    await openSideBySideWithChoices(page);
    const target = page.locator(".st-side-by-side__target");
    // q1's title already has a de translation, so its button shows no count.
    await target.locator("[data-name=q1]").getByRole("button", { name: "All strings are translated" }).click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("Question 1");
    const titleRow = dialog.locator("table tr").filter({ hasText: "Question title" });
    await expect(titleRow.locator("textarea").nth(0)).toHaveValue("Question 1");
    const targetCell = titleRow.locator("textarea").nth(1);
    await expect(targetCell).toHaveValue("Frage 1");
    await targetCell.fill("Frage 1 dialog");
    await page.keyboard.press("Tab");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].title.de).toEqual("Frage 1 dialog");
    // The edit mirrored into the target pane behind the dialog.
    await closeStringsDialog(page);
    await expect(target.locator(".sv-string-editor").getByText("Frage 1 dialog")).toBeVisible();
    // The next element opens a dialog of its own - one element at a time.
    await target.locator("[data-name=q5] .svc-translation-state").click();
    await expect(dialog).toHaveCount(1);
    await expect(dialog.locator("table tr").filter({ hasText: "Choices: A" })).toHaveCount(1);
    await expect(dialog.locator("table tr").filter({ hasText: "Question 1" })).toHaveCount(0);
  });
});

const containersJson = {
  locale: "de",
  description: "Survey description",
  pages: [
    {
      name: "page1",
      elements: [
        { type: "panel", name: "panel1", description: "Panel 1 description", elements: [{ type: "text", name: "q1", title: "Question 1" }] },
        { type: "panel", name: "panel2", elements: [{ type: "text", name: "q2" }] }
      ]
    },
    { name: "page2", title: "Page 2 title", elements: [{ type: "text", name: "q3" }] }
  ]
};

async function openSideBySideContainers(page) {
  await setJSON(page, containersJson);
  await setCreatorProp(page, "translationMode", "sideBySide");
  await getTabbedMenuItemByText(page, "Translation").click();
  await expect(page.locator(".st-side-by-side__source")).toBeVisible();
  await expect(page.locator(".st-side-by-side__target")).toBeVisible();
}

test.describe(title + " containers", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(url);
  });

  test("empty survey and page titles show placeholders with translate actions; a panel without strings is ignored", async ({ page }) => {
    await openSideBySideContainers(page);
    const target = page.locator(".st-side-by-side__target");
    // The button's accessible name is its state tooltip, and the name repeats across element
    // types, so the assertions scope it through the hosting title row. The survey has no
    // title - the placeholder hosts the translate action (untranslated: the description).
    await expect(target.locator("[aria-placeholder='Survey Title']")).toBeVisible();
    await expect(target.locator(".sd-container-modern__title").locator(".svc-translation-state--untranslated")).toBeVisible();
    // page1 has no title either; it stores no strings of its own at all (the nested panel
    // strings belong to the panel's action), so its button reads the "nothing" state.
    await expect(target.locator("[aria-placeholder='Page 1']")).toBeVisible();
    await expect(target.locator(".sd-page__title").getByRole("button", { name: "No strings to translate" })).toBeVisible();
    // panel1 (description only) gets a forced title row with a placeholder and the action;
    // panel2 has neither a title nor a description - no placeholder, no action.
    await expect(target.locator("[aria-placeholder='Panel Title']")).toHaveCount(1);
    await expect(target.locator(".sd-panel__title").locator(".svc-translation-state--untranslated")).toHaveCount(1);
    // The source pane gets no translate actions at all, whatever their state.
    const source = page.locator(".st-side-by-side__source");
    await expect(source.locator(".svc-translation-state")).toHaveCount(0);
  });

  test("survey strings dialog: own strings only, edits the description translation", async ({ page }) => {
    await openSideBySideContainers(page);
    const target = page.locator(".st-side-by-side__target");
    await target.locator(".sd-container-modern__title").locator(".svc-translation-state--untranslated").click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    // A survey without a title is named by the type name.
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("Survey");
    // Scoped to the survey-level strings - no rows of the nested elements.
    await expect(dialog.locator("table tr").filter({ hasText: "Question 1" })).toHaveCount(0);
    const row = dialog.locator("table tr").filter({ hasText: "Survey description" });
    await expect(row.locator("textarea").nth(0)).toHaveValue("Survey description");
    // The first untranslated target has the focus when the dialog opens.
    await expect(row.locator("textarea").nth(1)).toBeFocused();
    await row.locator("textarea").nth(1).fill("Umfragebeschreibung");
    await page.keyboard.press("Tab");
    const resultJson = await getJSON(page);
    expect(resultJson.description.de).toEqual("Umfragebeschreibung");
    // The edit mirrored into the target pane, and the button of the completed element lost
    // its count.
    await closeStringsDialog(page);
    await expect(target.locator(".sv-string-editor").getByText("Umfragebeschreibung")).toBeVisible();
    await expect(target.locator(".sd-container-modern__title .svc-translation-state--translated")).toBeVisible();
  });

  test("page strings dialog: an empty page falls back to the all-strings mode and edits the title", async ({ page }) => {
    await openSideBySideContainers(page);
    const target = page.locator(".st-side-by-side__target");
    await target.locator(".sd-page__title").getByRole("button", { name: "No strings to translate" }).click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("table tr").filter({ hasText: "Question 1" })).toHaveCount(0);
    // page1 stores no strings, so the used-only default would show an empty table - the dialog
    // opens on All Strings and Used Strings cannot bring the empty table back.
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("page1");
    await expect(getStringsFilterRadio(page, "All Strings")).toBeChecked();
    await expect(getStringsFilterRadio(page, "Used Strings")).toBeDisabled();
    const titleRow = dialog.locator("table tr").filter({ hasText: "Page title" });
    await titleRow.locator("textarea").nth(1).fill("Seite 1");
    await page.keyboard.press("Tab");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].title.de).toEqual("Seite 1");
    await closeStringsDialog(page);
    await expect(target.locator(".sv-string-editor").getByText("Seite 1")).toBeVisible();
  });

  test("panel strings dialog: available through the forced title row, edits the description translation", async ({ page }) => {
    await openSideBySideContainers(page);
    const target = page.locator(".st-side-by-side__target");
    await target.locator(".sd-panel__title").locator(".svc-translation-state--untranslated").click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".sv-popup__body-header")).toHaveText("panel1");
    await expect(dialog.locator("table tr").filter({ hasText: "Question 1" })).toHaveCount(0);
    const row = dialog.locator("table tr").filter({ hasText: "Panel description" });
    await expect(row.locator("textarea").nth(0)).toHaveValue("Panel 1 description");
    await row.locator("textarea").nth(1).fill("Panelbeschreibung");
    await page.keyboard.press("Tab");
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].description.de).toEqual("Panelbeschreibung");
    await closeStringsDialog(page);
    await expect(target.getByText("Panelbeschreibung")).toBeVisible();
  });

  test("element strings dialog: the close button keeps an edit, and the pane shows it", async ({ page }) => {
    await openSideBySideContainers(page);
    const target = page.locator(".st-side-by-side__target");
    await target.locator(".sd-panel__title").locator(".svc-translation-state--untranslated").click();
    const dialog = getStringsDialog(page);
    await expect(dialog).toBeVisible();
    const row = dialog.locator("table tr").filter({ hasText: "Panel description" });
    await row.locator("textarea").nth(1).fill("Panelbeschreibung");
    await page.keyboard.press("Tab");
    // Close and Done do the same: the edits are already applied.
    await dialog.locator(".sv-popup__close-button").click();
    await expect(dialog).toHaveCount(0);
    const resultJson = await getJSON(page);
    expect(resultJson.pages[0].elements[0].description.de).toEqual("Panelbeschreibung");
    await expect(target.getByText("Panelbeschreibung")).toBeVisible();
    await expect(target.locator(".sd-panel__title .svc-translation-state--translated")).toBeVisible();
  });
});
