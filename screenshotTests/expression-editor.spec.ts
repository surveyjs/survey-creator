import { Locator, Page } from "@playwright/test";
import { url, test, expect, compareScreenshot, resetFocusToBody } from "./helper";

const title = "Expression editor Screenshot";

const json = {
  elements: [
    { type: "radiogroup", name: "q1", title: "Favorite fruit", choices: ["apple", "banana", "cherry"] },
    { type: "text", name: "q2" }
  ]
};

async function openVisibleIf(page: Page, theme: string, visibleIf?: string): Promise<Locator> {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto(url);
  await page.evaluate(([json, theme, visibleIf]) => {
    const creator = window["creator"];
    creator.propertyGridNavigationMode = "buttons";
    creator.expressionsValidateVariables = true;
    if (theme === "dark") creator.applyCreatorTheme(window["SurveyTheme"].DefaultDark);
    creator.JSON = json;
    if (visibleIf) creator.survey.getQuestionByName("q2").visibleIf = visibleIf;
  }, [json, theme, visibleIf] as const);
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
function getPicker(root: Locator): Locator {
  return root.locator(".sv-popup.svc-expression-editor__picker-popup .sv-popup__container").filter({ visible: true });
}
async function openPicker(root: Locator, name: "Insert function" | "Insert question or variable"): Promise<Locator> {
  await root.getByRole("button", { name }).click();
  const picker = getPicker(root);
  await expect(picker.getByRole("combobox", { name })).toBeFocused();
  return picker;
}
// The page area that holds every element given: a popup is drawn outside the editor's box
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
  // no hover on the toolbar button or a row
  await page.mouse.move(0, 0);
  await compareScreenshot(page, undefined, screenshotName, { clip: await getArea(elements) });
}

for (const theme of ["light", "dark"]) {
  const suffix = theme === "dark" ? "-dark" : "";
  test.describe(`${title} (${theme})`, () => {
    test("the closed editor with highlighting", async ({ page }) => {
      await openVisibleIf(page, theme, "{q1} = 'apple' and iif({q1} notempty, 1, 0) > 0.5 or {q1} anyof ['banana', 'cherry']");
      await resetFocusToBody(page);
      await compareArea(page, [getEditorBox(page)], `expression-editor-closed${suffix}.png`);
    });

    test("the variables suggestions", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      await page.keyboard.type("{");
      await compareArea(page, [getEditorBox(page), getSuggestions(page)], `expression-editor-suggestions-variables${suffix}.png`);
    });

    test("the choices suggestions", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      await page.keyboard.type("{q1} = ");
      await expect(getSuggestions(page).getByRole("option")).toHaveCount(3);
      await compareArea(page, [getEditorBox(page), getSuggestions(page)], `expression-editor-suggestions-choices${suffix}.png`);
    });

    test("the suggestions with a focused function, collapsed and expanded", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      await page.keyboard.type("da");
      await page.keyboard.press("ArrowDown");
      const suggestions = getSuggestions(page);
      await expect(suggestions.locator(".sv-list__item--focused")).toHaveText("dateDiff");
      await compareArea(page, [getEditorBox(page), suggestions], `expression-editor-suggestions-function${suffix}.png`);
      await suggestions.getByRole("button", { name: "Show details" }).click();
      await expect(suggestions.locator(".svc-expression-editor__function-result")).toBeVisible();
      await compareArea(page, [getEditorBox(page), suggestions], `expression-editor-suggestions-function-expanded${suffix}.png`);
    });

    test("the signature hint", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      await page.keyboard.type("iif(");
      await page.keyboard.press("Escape");
      const hint = getEditorBox(page).locator(".svc-expression-editor__signature");
      await expect(getSuggestions(page)).toBeHidden();
      await compareArea(page, [getEditorBox(page), hint], `expression-editor-signature-hint${suffix}.png`);
    });

    test("a problem with its fixes popup", async ({ page }) => {
      const editor = await openVisibleIf(page, theme, "{q9} = 'apple'");
      await editor.click();
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowRight");
      const problem = getEditorBox(page).locator(".svc-expression-editor__problem-popup");
      await expect(problem.getByRole("button", { name: "Did you mean q1?" })).toBeVisible();
      await compareArea(page, [getEditorBox(page), problem], `expression-editor-problem${suffix}.png`);
    });

    test("the variable picker with a highlighted row and its title", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      const picker = await openPicker(getEditorBox(page), "Insert question or variable");
      await picker.getByRole("option", { name: "q1" }).click();
      await expect(picker.locator(".svc-expression-editor__picker-title")).toHaveText("Favorite fruit");
      await compareArea(page, [getEditorBox(page), picker], `expression-editor-picker-variables${suffix}.png`);
    });

    test("the function picker with a highlighted function, collapsed and expanded", async ({ page }) => {
      const editor = await openVisibleIf(page, theme);
      await editor.click();
      const picker = await openPicker(getEditorBox(page), "Insert function");
      await page.keyboard.type("iif");
      await expect(picker.locator(".sv-list__item[aria-selected='true']")).toHaveText("iif");
      await compareArea(page, [getEditorBox(page), picker], `expression-editor-picker-function${suffix}.png`);
      await picker.getByRole("button", { name: "Show details" }).click();
      await expect(picker.locator(".svc-expression-editor__function-result")).toBeVisible();
      await expect(picker).toHaveCSS("width", /^4\d\dpx$/);
      await compareArea(page, [getEditorBox(page), picker], `expression-editor-picker-function-expanded${suffix}.png`);
    });

    test("the function picker in the condition popup, in a short window", async ({ page }) => {
      await openVisibleIf(page, theme);
      // the popup has no switch to its text mode of its own
      await page.evaluate(() => {
        window["creator"].onPropertyGridShowPopup.add((_, options) => {
          options.popupEditor.setIsFastEntry(true);
        });
      });
      await getEditorBox(page).getByRole("button", { name: "Edit" }).click();
      const popup = page.locator(".sv-popup.svc-property-editor.sv-popup--modal-popup");
      const editor = popup.locator("textarea.svc-expression-editor__input");
      await editor.click();
      await page.keyboard.type("{q1} = ");
      await page.keyboard.press("Escape");
      await page.setViewportSize({ width: 1280, height: 420 });
      const picker = await openPicker(popup, "Insert function");
      await page.keyboard.type("iif");
      await expect(picker.locator(".sv-list__item[aria-selected='true']")).toHaveText("iif");
      await page.mouse.move(0, 0);
      await compareScreenshot(page, undefined, `expression-editor-condition-popup-picker${suffix}.png`);
    });
  });
}

test.describe(title, () => {
  test("the variable picker renders a title with markup as the designer does", async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 1000 });
    await page.goto(url);
    await page.evaluate((json) => {
      const creator = window["creator"];
      creator.propertyGridNavigationMode = "buttons";
      creator.JSON = json;
      // the application renders titles with markup as HTML
      creator.survey.onTextMarkdown.add((_, options) => {
        if (options.text.indexOf("<") > -1) options.html = options.text;
      });
    }, {
      elements: [
        { type: "radiogroup", name: "q1", title: "Favorite <em>fruit</em> (<strong>one</strong>)", choices: ["apple", "banana"] },
        { type: "text", name: "q2" }
      ]
    });
    await page.locator("[data-sv-drop-target-survey-element='q2'] .svc-question__content").click();
    await page.getByTitle("Conditions").click();
    await getEditorBox(page).getByRole("textbox", { name: "Make the question visible if" }).click();
    const picker = await openPicker(getEditorBox(page), "Insert question or variable");
    await picker.getByRole("option", { name: "q1" }).click();
    const pickerTitle = picker.locator(".svc-expression-editor__picker-title");
    await expect(pickerTitle).toHaveText("Favorite fruit (one)");
    await expect(pickerTitle.locator("em")).toHaveText("fruit");
    await expect(pickerTitle.locator("strong")).toHaveText("one");
    await compareArea(page, [getEditorBox(page), picker], "expression-editor-picker-variables-html-title.png");
  });
});
