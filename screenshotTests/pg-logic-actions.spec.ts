import { url, compareScreenshot, test, setJSON, getPropertyGridCategory, getListItemByText, generalGroupName, logicGroupName, expect, getVisibleSelectListItemByText, hideContentBehindPopup, showContentBehindPopup } from "./helper";

const title = "Actions in Logic section Screenshot";

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
  });

  test("Check states", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });

    await setJSON(page, {
      showQuestionNumbers: true,
      "logoPosition": "right",
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "text",
              "name": "question1"
            }
          ]
        }
      ]
    });

    await page.locator(".svc-question__content").click({ position: { x: 10, y: 10 } });
    await getPropertyGridCategory(page, generalGroupName).click();
    await getPropertyGridCategory(page, logicGroupName).click();

    const sectionContentElement = page.getByRole("group", { name: "Conditions" });

    await expect(sectionContentElement).toBeVisible();
    await compareScreenshot(page, sectionContentElement, "logic-button-default.png");

    await sectionContentElement.locator(".sd-action").nth(1).hover();
    await compareScreenshot(page, sectionContentElement, "logic-button-hovered.png");
  });

  test("Check list item styles into logic popup", async ({ page }) => {
    const json2 = {
      showQuestionNumbers: true,
      "elements": [
        {
          "type": "text",
          "name": "question1",
        }, {
          "type": "dropdown",
          "name": "region",
          "title": "Select a region",
          "choices": ["Africa", "Americas", "Asia", "Europe", "Oceania"]
        }
      ]
    };

    await page.setViewportSize({ width: 1280, height: 900 });

    await setJSON(page, json2);
    await page.locator(".svc-question__content").first().click({ position: { x: 10, y: 10 } });
    await getPropertyGridCategory(page, generalGroupName).click();
    await getPropertyGridCategory(page, logicGroupName).click();

    const sectionContentElement = page.getByRole("group", { name: "Conditions" });

    await sectionContentElement.locator(".sd-action").nth(1).click();
    // The dialog moves the focus to its first input 100 ms after it opens; the Tab presses below start from the dropdown
    await expect(page.locator(".sv-popup--modal-popup .sv-popup__container :focus")).toHaveCount(1);
    await page.locator(".sl-dropdown").first().click();
    await getVisibleSelectListItemByText(page, "region").click({ position: { x: 10, y: 20 } });
    await expect(getVisibleSelectListItemByText(page, "region")).toHaveCount(0);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");

    await hideContentBehindPopup(page);
    await compareScreenshot(page, page.locator(".sv-popup.svc-property-editor.sv-popup--modal-popup .sv-popup__container"), "pg-logic-popup-dropdown-list-item--focused.png");
    await showContentBehindPopup(page);
  });

  test("Check empty question list into logic popup", async ({ page }) => {
    // https://github.com/surveyjs/survey-creator/issues/8260
    // The only question can't reference itself, so the question dropdown opens an empty list
    await page.setViewportSize({ width: 1280, height: 900 });

    await setJSON(page, {
      "elements": [
        {
          "type": "matrix",
          "name": "question2",
          "columns": [{ "value": "column1", "text": "Column 1" }, { "value": "column2", "text": "Column 2" }],
          "rows": [{ "value": "row1", "text": "Row 1" }, { "value": "row2", "text": "Row 2" }]
        }
      ]
    });
    await page.locator(".svc-question__content").first().click({ position: { x: 10, y: 10 } });
    await getPropertyGridCategory(page, generalGroupName).click();
    await getPropertyGridCategory(page, logicGroupName).click();

    const sectionContentElement = page.getByRole("group", { name: "Conditions" });

    await sectionContentElement.locator(".sd-action").nth(1).click();
    await expect(page.locator(".sv-popup--modal-popup .sv-popup__container :focus")).toHaveCount(1);
    await page.locator(".sl-dropdown").first().click();
    // The empty list has nothing to focus, so 100 ms after it opens its popup takes the focus from the
    // dropdown, and the dropdown loses its focused (dark) look. The baseline shows that final state: wait
    // for it, with the list still open, instead of taking the screenshot while the focus is moving
    await expect(page.locator(".sv-popup:focus .sd-selectlist__empty-text")).toBeVisible();

    await hideContentBehindPopup(page);
    await compareScreenshot(page, page.locator(".sv-popup.svc-property-editor.sv-popup--modal-popup .sv-popup__container"), "pg-logic-popup-dropdown-list--empty.png");
    await showContentBehindPopup(page);
  });

  test("Check run expression description", { tag: "@fresh-page" }, async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });

    await page.evaluate(() => {
      (window as any).SurveyCreatorCore.editorLocalization.getLocale().pe.expressionHelp = "Use curly brackets to access answers: `{question1} + {question2}`. Expressions also support functions: `iif()`, `today()`, `age()`, `min()`, `max()`, `count()`, `avg()`, and others";
    });

    await setJSON(page, {});
    await getPropertyGridCategory(page, logicGroupName).click();
    await page.locator("[data-name='triggers'] .sd-action").nth(1).click();
    await page.locator("[data-name='runExpression']").getByRole("button", { name: "Show description" }).click();

    await compareScreenshot(page, page.locator("[data-name='runExpression']"), "run-expression-description.png");
  });
});
