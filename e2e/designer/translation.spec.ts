import { url, test, expect, setJSON, getTabbedMenuItemByText } from "../helper";

const title = "Translation tab";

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
