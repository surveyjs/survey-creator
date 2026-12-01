import { url, test, expect, setJSON, getTabbedMenuItemByText } from "../helper";

const title = "Translation tab";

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

  test("the machine-translation dialog keeps its height when a page group collapses or expands", async ({ page }) => {
    await page.goto(url);
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.evaluate(() => {
      (window as any).creator.onMachineTranslate.add(() => { });
    });
    await setJSON(page, {
      locale: "de",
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
    });
    await getTabbedMenuItemByText(page, "Translation").click();
    await page.locator("button[title='Auto-translate All']").last().click();
    const dialog = page.locator(".sv-popup.st-machine-translation-dialog");
    const container = dialog.locator(".sv-popup__container");
    await expect(dialog).toBeVisible();
    // Measured once the opening animation (a slide up) is over.
    await expect(dialog).not.toHaveClass(/sv-popup--enter/);
    // The full height of the overlay, whatever the table holds.
    const overlay = await dialog.evaluate((el: HTMLElement) => {
      const style = getComputedStyle(el);
      return { top: parseFloat(style.paddingTop), height: el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) };
    });
    const box = await container.boundingBox();
    expect(Math.round(box!.y)).toBe(Math.round(overlay.top));
    expect(Math.round(box!.height)).toBe(Math.round(overlay.height));

    const groupTitle = dialog.locator(".st-translation-group .st-panel__title").first();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
    await groupTitle.click();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "false");
    expect(await container.boundingBox()).toEqual(box);
    await groupTitle.click();
    await expect(groupTitle).toHaveAttribute("aria-expanded", "true");
    expect(await container.boundingBox()).toEqual(box);
  });
});
