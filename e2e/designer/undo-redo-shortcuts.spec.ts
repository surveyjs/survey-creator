import { url, urlRichText, urlThemeTab, test, expect, getJSON, setJSON, getTabbedMenuItemByText, creatorTabThemeName } from "../helper";
import { typeIntoStringEditor } from "./translation-helper";

const title = "Ctrl+Z and Ctrl+Y";

// The Translations tab has tests of its own in translation-side-by-side.spec.ts.
test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
  });
  const isFocusOnBody = (page) => page.evaluate(() => document.activeElement === document.body);

  test("Designer: the keys work in an inline editor and right after leaving it, Delete does not delete the question", async ({ page }) => {
    await page.goto(url);
    await setJSON(page, { elements: [{ type: "text", name: "q1", title: "Old" }] });
    const editor = page.locator(".svc-question__content .sv-string-editor").first();
    const getTitle = async () => (await getJSON(page)).pages[0].elements[0].title;
    await typeIntoStringEditor(page, editor, "New");
    expect(await isFocusOnBody(page)).toBe(true);
    await page.keyboard.press("Delete");
    expect(await getTitle()).toBe("New");
    await page.keyboard.press("Control+z");
    await expect(editor).toHaveText("Old");
    expect(await getTitle()).toBe("Old");
    await page.keyboard.press("Control+y");
    await expect(editor).toHaveText("New");

    await editor.click();
    await page.keyboard.press("Control+z");
    await expect(editor).toHaveText("Old");
    await expect(editor).toBeFocused();
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Typed");
    await page.keyboard.press("Control+z");
    await expect(editor).toHaveText("Old");
    await expect(editor).toBeFocused();
    expect(await getTitle()).toBe("Old");
    await page.keyboard.press("Control+y");
    await expect(editor).toHaveText("Typed");
    expect(await getTitle()).toBe("Typed");
  });

  test("Designer: in a rich text editor nobody has typed in, Ctrl+Z gets to the previous change", async ({ page }) => {
    await page.goto(urlRichText);
    await setJSON(page, { title: "Survey", description: "<p>Hello</p>", elements: [{ type: "text", name: "q1", title: "Old" }] });
    const getState = async () => {
      const json = await getJSON(page);
      return [json.description, json.pages[0].elements[0].title];
    };
    await page.evaluate(() => { (window as any).creator.survey.getQuestionByName("q1").title = "New"; });
    const editor = page.locator(".sd-header__text .sd-description .sv-string-editor");
    await editor.click();
    await expect(editor).toBeFocused();
    await page.keyboard.press("Control+z");
    await expect(editor).toBeFocused();
    expect(await getState()).toEqual(["<p>Hello</p>", "Old"]);
    await page.keyboard.press("Control+y");
    expect(await getState()).toEqual(["<p>Hello</p>", "New"]);
  });

  test("Themes: the keys work when no element has the focus", async ({ page }) => {
    await page.goto(urlThemeTab);
    await setJSON(page, { elements: [{ type: "text", name: "q1" }] });
    await getTabbedMenuItemByText(page, creatorTabThemeName).click();
    await expect(page.locator(".svc-creator-tab__content .sd-root-modern").first()).toBeVisible();
    const isPanelless = () => page.evaluate(() => (window as any).creator.getPlugin("theme").themeModel.isPanelless);
    await page.evaluate(() => { (window as any).creator.getPlugin("theme").themeModel.isPanelless = true; });
    // An empty place of the survey preview
    await page.mouse.click(300, 900);
    expect(await isFocusOnBody(page)).toBe(true);
    await page.keyboard.press("Control+z");
    expect(await isPanelless()).toBe(false);
    await page.keyboard.press("Control+y");
    expect(await isPanelless()).toBe(true);
  });
});
