import { test, expect, Locator, Page } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";
import { axeOptions, url } from "./helper";

const json = {
  elements: [
    { type: "text", name: "price" },
    { type: "text", name: "quantity" },
    { type: "expression", name: "total", expression: "{price} * {quantity}" }
  ]
};

async function load(page: Page, readOnly: boolean = false): Promise<void> {
  await page.evaluate(([json, readOnly]) => {
    const creator = window["creator"];
    creator.readOnly = readOnly;
    creator.JSON = json;
  }, [json, readOnly] as const);
}
function getContent(page: Page): Locator {
  return page.locator("[data-sv-drop-target-survey-element='total'] .svc-question__content");
}
function getField(page: Page): Locator {
  return getContent(page).locator(".svc-expression-banner__field");
}
function getTextarea(page: Page): Locator {
  return getContent(page).locator("textarea.svc-expression-editor__input");
}
function getSuggestions(page: Page): Locator {
  return getContent(page).locator(".sv-popup.svc-expression-editor__suggestions .sv-popup__container");
}
function getExpression(page: Page): Promise<string> {
  return page.evaluate(() => window["creator"].survey.getQuestionByName("total").expression);
}
// the suggestions' focused row: the one the textarea's aria-activedescendant points at
async function getFocusedId(page: Page): Promise<string> {
  return (await getSuggestions(page).locator(".sv-list__item--focused").getAttribute("id")) || "";
}

test.describe("expression in place a11y", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
    await injectAxe(page);
    await page.setViewportSize({ width: 1600, height: 1000 });
  });

  test("axe: the banner's field, the editor with the suggestions open, and a read-only creator's banner", async ({ page }) => {
    await load(page);
    await expect(getField(page)).toHaveText("{price} * {quantity}");
    await checkA11y(page, "#survey-creator", { axeOptions });

    await getField(page).click();
    await expect(getTextarea(page)).toBeFocused();
    await page.keyboard.type(" + {");
    await expect(getSuggestions(page)).toBeVisible();
    await checkA11y(page, "#survey-creator", { axeOptions });

    await load(page, true);
    await expect(getField(page)).toHaveText("{price} * {quantity}");
    await expect(getField(page)).not.toHaveAttribute("role");
    await checkA11y(page, "#survey-creator", { axeOptions });
  });

  test("keyboard only: reach the banner, edit, Ctrl+Space, arrows, Enter, Esc, Ctrl+Enter; the focus goes back to the field", async ({ page }) => {
    await load(page);
    const field = getField(page);
    const textarea = getTextarea(page);
    // Tab from the page's start until the field has the focus
    let presses = 0;
    while(!(await field.evaluate((el) => (el.getRootNode() as Document).activeElement === el)) && presses < 200) {
      await page.keyboard.press("Tab");
      presses++;
    }
    await expect(field).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(textarea).toBeFocused();

    await page.keyboard.type(" + ");
    await page.keyboard.press("Control+Space");
    await expect(getSuggestions(page)).toBeVisible();
    await expect(textarea).toBeFocused();
    const first = await getFocusedId(page);
    expect(first).not.toBe("");
    await expect(textarea).toHaveAttribute("aria-activedescendant", first);
    await page.keyboard.press("ArrowDown");
    await expect(textarea).not.toHaveAttribute("aria-activedescendant", first);
    await expect(textarea).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(textarea).toHaveAttribute("aria-activedescendant", first);
    await expect(textarea).toBeFocused();

    // Enter inserts the row's title; the edit goes on
    const title = (await getSuggestions(page).locator("#" + first + " .svc-expression-editor__suggestion-title").textContent()) || "";
    expect(title).not.toBe("");
    await page.keyboard.press("Enter");
    await expect(getSuggestions(page)).toBeHidden();
    await expect(textarea).toBeFocused();
    // a function's row inserts its parentheses too
    const value = await textarea.inputValue();
    expect(value.startsWith("{price} * {quantity} + " + title)).toBe(true);

    // Esc with the list open closes the list only
    await page.keyboard.type(" {");
    await expect(getSuggestions(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(getSuggestions(page)).toBeHidden();
    await expect(textarea).toBeFocused();

    // Esc with no list cancels: the focus goes back to the field
    await page.keyboard.press("Escape");
    await expect(textarea).toHaveCount(0);
    await expect(field).toBeFocused();
    expect(await getExpression(page)).toBe("{price} * {quantity}");

    // Ctrl+Enter commits: the focus goes back to the field
    await page.keyboard.press("Enter");
    await expect(textarea).toBeFocused();
    await page.keyboard.type(" + 1");
    await page.keyboard.press("Control+Enter");
    await expect(textarea).toHaveCount(0);
    await expect(field).toBeFocused();
    expect(await getExpression(page)).toBe("{price} * {quantity} + 1");
  });
});
