import { test, expect, Locator, Page } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";
import { axeOptions, url } from "./helper";
import { isReactPackage, reactOnlyReason } from "../e2e/helper";

// The selectors use the editor's shared CSS classes and ARIA, which Angular and Vue render too
test.skip(!isReactPackage(), reactOnlyReason);

const json = {
  elements: [
    { type: "radiogroup", name: "q1", title: "Favorite fruit", choices: ["apple", "banana", "cherry"] },
    { type: "text", name: "q2", visibleIf: "{q1} = 'apple'" }
  ]
};

async function openVisibleIf(page: Page): Promise<Locator> {
  await page.evaluate((json) => {
    const creator = window["creator"];
    creator.propertyGridNavigationMode = "buttons";
    creator.JSON = json;
  }, json);
  await page.locator("[data-sv-drop-target-survey-element='q2'] .svc-question__content").click();
  await page.getByTitle("Conditions").click();
  return getEditorBox(page).getByRole("textbox", { name: "Make the question visible if" });
}
function getEditorBox(page: Page): Locator {
  return page.locator(".spg-question[data-name='visibleIf']");
}
function getSuggestions(page: Page): Locator {
  return getEditorBox(page).locator(".sv-popup.svc-expression-editor__suggestions .sv-popup__container");
}
function getPicker(page: Page): Locator {
  return getEditorBox(page).locator(".sv-popup.svc-expression-editor__picker-popup .sv-popup__container").filter({ visible: true });
}
// the suggestions' focused row: the one the textarea's aria-activedescendant points at
async function getFocusedId(page: Page): Promise<string> {
  return (await getSuggestions(page).locator(".sv-list__item--focused").getAttribute("id")) || "";
}

test.describe("expression editor a11y", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
    await injectAxe(page);
    await page.setViewportSize({ width: 1600, height: 1000 });
  });

  test("axe: the editor closed, with the suggestions, and with each picker", async ({ page }) => {
    const editor = await openVisibleIf(page);
    await expect(editor).toHaveValue("{q1} = 'apple'");
    await checkA11y(page, "#survey-creator", { axeOptions });

    await editor.click();
    await page.keyboard.press("End");
    await page.keyboard.type(" and {");
    await expect(getSuggestions(page)).toBeVisible();
    await checkA11y(page, "#survey-creator", { axeOptions });
    await page.keyboard.press("Escape");

    await getEditorBox(page).getByRole("button", { name: "Insert question or variable" }).click();
    await expect(getPicker(page).getByRole("combobox")).toBeFocused();
    await checkA11y(page, "#survey-creator", { axeOptions });
    await page.keyboard.press("Escape");
    await expect(getPicker(page)).toHaveCount(0);

    await getEditorBox(page).getByRole("button", { name: "Insert function" }).click();
    const picker = getPicker(page);
    await expect(picker.getByRole("combobox")).toBeFocused();
    await page.keyboard.type("iif");
    await expect(picker.getByRole("button", { name: "Show details" })).toBeVisible();
    await checkA11y(page, "#survey-creator", { axeOptions });
    await picker.getByRole("button", { name: "Show details" }).click();
    await expect(picker.locator(".svc-expression-editor__function-result")).toBeVisible();
    await checkA11y(page, "#survey-creator", { axeOptions });
  });

  test("keyboard only, suggestions: Ctrl+Space, arrows, Enter and Esc keep the focus in the textarea", async ({ page }) => {
    const editor = await openVisibleIf(page);
    await editor.focus();
    await page.keyboard.press("End");
    await page.keyboard.type(" and ");
    await page.keyboard.press("Control+Space");
    await expect(getSuggestions(page)).toBeVisible();
    await expect(editor).toBeFocused();
    await expect(editor).toHaveAttribute("aria-controls", /_suggestions$/);
    const first = await getFocusedId(page);
    expect(first).not.toBe("");
    await expect(editor).toHaveAttribute("aria-activedescendant", first);

    await page.keyboard.press("ArrowDown");
    await expect(editor).not.toHaveAttribute("aria-activedescendant", first);
    const second = await getFocusedId(page);
    expect(second).not.toBe(first);
    await expect(editor).toHaveAttribute("aria-activedescendant", second);
    await expect(editor).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(editor).toHaveAttribute("aria-activedescendant", first);
    await expect(editor).toBeFocused();

    // the row's title, without its dimmed detail: the text Enter inserts
    const title = (await getSuggestions(page).locator("#" + first + " .svc-expression-editor__suggestion-title").textContent()) || "";
    expect(title).not.toBe("");
    await page.keyboard.press("Enter");
    await expect(getSuggestions(page)).toBeHidden();
    await expect(editor).toBeFocused();
    await expect(editor).not.toHaveAttribute("aria-activedescendant");
    const value = await editor.inputValue();
    expect(value.startsWith("{q1} = 'apple' and ")).toBe(true);
    expect(value).toContain(title);

    await page.keyboard.type(" {");
    await expect(getSuggestions(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(getSuggestions(page)).toBeHidden();
    await expect(editor).not.toHaveAttribute("aria-activedescendant");
    await expect(editor).toBeFocused();
  });

  test("keyboard only, pickers: Tab to the button, Enter, arrows, the details toggle, Enter applies, Esc cancels", async ({ page }) => {
    const editor = await openVisibleIf(page);
    await editor.focus();
    await page.keyboard.press("End");
    await page.keyboard.type(" or ");
    // Tab would accept a suggestion
    if (await getSuggestions(page).isVisible()) await page.keyboard.press("Escape");
    await expect(getSuggestions(page)).toBeHidden();

    // the function picker: Tab to its button (the second), Enter
    const functionButton = getEditorBox(page).getByRole("button", { name: "Insert function" });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(functionButton).toBeFocused();
    await page.keyboard.press("Enter");
    const picker = getPicker(page);
    const search = picker.getByRole("combobox", { name: "Insert function" });
    await expect(search).toBeFocused();
    const highlighted = picker.locator(".sv-list__item[aria-selected='true']");
    const firstId = await highlighted.getAttribute("id");
    await expect(search).toHaveAttribute("aria-activedescendant", firstId!);
    await page.keyboard.press("ArrowDown");
    await expect(highlighted).not.toHaveAttribute("id", firstId!);
    const secondId = await highlighted.getAttribute("id");
    expect(secondId).not.toBe(firstId);
    await expect(search).toHaveAttribute("aria-activedescendant", secondId!);
    await page.keyboard.press("ArrowUp");
    await expect(search).toHaveAttribute("aria-activedescendant", firstId!);

    // the details toggle: Tab from the search box, Enter shows and hides the details
    await page.keyboard.type("iif");
    await page.keyboard.press("Tab");
    const toggle = picker.locator(".svc-expression-editor__function-toggle");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveText("Hide details");
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveText("Show details");

    // back to the search box, Enter applies
    await page.keyboard.press("Shift+Tab");
    await expect(search).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(picker).toHaveCount(0);
    await expect(editor).toBeFocused();
    await expect(editor).toHaveValue("{q1} = 'apple' or iif()");

    // the variable picker: Tab to its button (the first), Enter, Esc cancels
    await page.keyboard.press("Tab");
    await expect(getEditorBox(page).getByRole("button", { name: "Insert question or variable" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(picker.getByRole("combobox", { name: "Insert question or variable" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Escape");
    await expect(picker).toHaveCount(0);
    await expect(editor).toBeFocused();
    await expect(editor).toHaveValue("{q1} = 'apple' or iif()");
  });
});
