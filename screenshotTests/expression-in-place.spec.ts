import { Locator, Page } from "@playwright/test";
import { url, test, expect, compareScreenshot, resetFocusToBody } from "./helper";

const title = "Expression in place Screenshot";

async function load(page: Page, theme: string, expression: string | undefined, readOnly: boolean = false): Promise<void> {
  await page.setViewportSize({ width: 1600, height: 1400 });
  await page.goto(url);
  await page.evaluate(([theme, expression, readOnly]) => {
    const creator = window["creator"];
    creator.expressionsValidateVariables = true;
    if (theme === "dark") creator.applyCreatorTheme(window["SurveyTheme"].DefaultDark);
    creator.readOnly = readOnly;
    creator.JSON = {
      elements: [
        { type: "text", name: "price" },
        { type: "text", name: "quantity" },
        { type: "expression", name: "total", expression: expression }
      ]
    };
  }, [theme, expression, readOnly] as const);
}
function getContent(page: Page): Locator {
  return page.locator("[data-sv-drop-target-survey-element='total'] .svc-question__content");
}
function getField(page: Page): Locator {
  return getContent(page).locator(".svc-expression-banner__field");
}
async function startEditing(page: Page): Promise<Locator> {
  await getField(page).click();
  const textarea = getContent(page).locator("textarea.svc-expression-editor__input");
  await expect(textarea).toBeFocused();
  return textarea;
}
// The page area that holds every element given: a popup is drawn outside the question's box
async function getArea(elements: Array<Locator>): Promise<{ x: number, y: number, width: number, height: number }> {
  const boxes = [];
  for (const element of elements) {
    await expect(element).toBeVisible();
    boxes.push((await element.boundingBox())!);
  }
  const padding = 8;
  const left = Math.max(0, Math.floor(Math.min(...boxes.map(b => b.x)) - padding));
  const top = Math.max(0, Math.floor(Math.min(...boxes.map(b => b.y)) - padding));
  const right = Math.ceil(Math.max(...boxes.map(b => b.x + b.width)) + padding);
  const bottom = Math.ceil(Math.max(...boxes.map(b => b.y + b.height)) + padding);
  return { x: left, y: top, width: right - left, height: bottom - top };
}
async function compareArea(page: Page, elements: Array<Locator>, screenshotName: string): Promise<void> {
  // no hover on the question, the toolbar buttons or a row
  await page.mouse.move(0, 0);
  await compareScreenshot(page, undefined, screenshotName, { clip: await getArea(elements) });
}

for (const theme of ["light", "dark"]) {
  const suffix = theme === "dark" ? "-dark" : "";
  test.describe(`${title} (${theme})`, () => {
    test("the idle field with an expression", async ({ page }) => {
      await load(page, theme, "{price} * {quantity}");
      await expect(getField(page)).toHaveText("{price} * {quantity}");
      await compareArea(page, [getContent(page)], `expression-in-place-idle${suffix}.png`);
    });

    test("the idle field with the placeholder", async ({ page }) => {
      await load(page, theme, undefined);
      await expect(getField(page)).toHaveText("Type expression here...");
      await compareArea(page, [getContent(page)], `expression-in-place-placeholder${suffix}.png`);
    });

    test("the banner of a read-only creator", async ({ page }) => {
      await load(page, theme, "{price} * {quantity}", true);
      await expect(getField(page)).toHaveText("{price} * {quantity}");
      await expect(getField(page)).not.toHaveAttribute("role");
      await compareArea(page, [getContent(page)], `expression-in-place-read-only${suffix}.png`);
    });

    test("edit mode with the variables suggestions", async ({ page }) => {
      await load(page, theme, "{price} * {quantity}");
      await startEditing(page);
      await page.keyboard.type(" + {");
      const suggestions = getContent(page).locator(".sv-popup.svc-expression-editor__suggestions .sv-popup__container");
      await expect(suggestions.getByRole("option")).toHaveCount(2);
      await compareArea(page, [getContent(page), suggestions], `expression-in-place-suggestions${suffix}.png`);
    });

    test("edit mode with a problem marked", async ({ page }) => {
      await load(page, theme, "{price} * {quantiti}");
      await startEditing(page);
      // the caret away from the problem: no fixes popup
      await page.keyboard.press("Home");
      await expect(getContent(page).locator(".svc-expression-editor__problem")).toHaveCount(1);
      await expect(getContent(page).locator(".svc-expression-editor__problem-popup")).toBeHidden();
      await compareArea(page, [getContent(page)], `expression-in-place-problem${suffix}.png`);
    });

    test("the field after an invalid commit", async ({ page }) => {
      await load(page, theme, "{price} * {quantity}");
      await startEditing(page);
      await page.keyboard.type(" +");
      await page.keyboard.press("Control+Enter");
      await expect(getField(page)).toHaveClass(/sd-formbox--error/);
      await resetFocusToBody(page);
      await compareArea(page, [getContent(page)], `expression-in-place-invalid${suffix}.png`);
    });
  });
}
