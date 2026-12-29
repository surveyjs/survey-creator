import { test, expect, url, urlDropdownCollapseView, setJSON, compareScreenshot } from "./helper";

const title = "Dropdown question creator test";

test.describe(title, () => {

  test("Check collapsed dropdown", async ({ page }) => {
    await page.goto(`${urlDropdownCollapseView}`);
    await page.setViewportSize({ width: 1920, height: 1080 });

    const questionSelector = page.locator(".svc-question__content");
    const buttonSelector = page.locator(".svc-question__dropdown-collapse-button");

    await setJSON(page, {
      showQuestionNumbers: true,
      elements: [
        {
          type: "dropdown",
          name: "q1",
          choices: ["Item 1", "Item 2", "Item 3"]
        }
      ]
    });

    await compareScreenshot(page, questionSelector, "collapsed-dropdown.png");

    await buttonSelector.click();
    // Keep the question hovered, but move off the choice row that expands under the pointer.
    await questionSelector.hover({ position: { x: 5, y: 5 } });
    await compareScreenshot(page, questionSelector, "not-collapsed-dropdown.png");
  });

  test("Dropdown formbox outer shadow is not clipped", async ({ page }) => {
    await page.goto(`${url}`);
    await page.setViewportSize({ width: 1920, height: 1080 });

    await setJSON(page, {
      showQuestionNumbers: true,
      elements: [
        {
          type: "dropdown",
          name: "q1",
          choices: ["Item 1", "Item 2", "Item 3"]
        }
      ]
    });

    const outerShadow = "0 0 0 8px #5c2ee6";
    await page.evaluate((outerShadow) => {
      const creator = (window as any).creator;
      creator.applyCreatorTheme({
        ...creator.creatorTheme,
        cssVariables: {
          ...creator.creatorTheme.cssVariables,
          "--sjs2-border-effect-component-formbox-default": outerShadow,
          "--sjs2-border-effect-component-formbox-hovered": outerShadow,
          "--sjs2-border-effect-component-formbox-readonly": outerShadow
        }
      });
    }, outerShadow);

    await expect(page.locator(".sd-question__content--dropdown .sd-dropdown")).toHaveCSS("box-shadow", /92, 46, 230/);

    await page.mouse.move(0, 0);
    await compareScreenshot(page, page.locator(".svc-question__content"), "dropdown-formbox-outer-shadow.png");
  });

  test("Check selected item in dropdown choices", async ({ page }) => {
    await page.goto(`${url}`);
    await page.setViewportSize({ width: 1920, height: 1080 });

    await setJSON(page, {
      showQuestionNumbers: true,
      elements: [
        {
          type: "dropdown",
          name: "q1",
          defaultValue: "Item 1",
          choices: ["Item 1", "Item 2"]
        }
      ]
    });

    await page.mouse.move(0, 0);
    await compareScreenshot(page, page.locator(".svc-question__content"), "dropdown-selected-item.png");
  });

  test("Long selected item text is truncated with ellipsis in read-only dropdown", async ({ page }) => {
    await page.goto(`${url}`);
    await page.setViewportSize({ width: 1920, height: 1080 });

    await setJSON(page, {
      showQuestionNumbers: true,
      elements: [
        {
          type: "dropdown",
          name: "q1",
          title: "Which data retention policy do you prefer for customer records?",
          defaultValue: "retain_active",
          readOnly: true,
          choices: [
            {
              value: "retain_active",
              text: "Retain all customer records for the full duration of the active business relationship and for an additional period of seven years after the relationship ends, in order to satisfy audit, tax, and regulatory obligations in every jurisdiction where the company operates."
            },
            {
              value: "retain_minimal",
              text: "Keep only the minimum set of personally identifiable fields required to fulfill contractual support obligations, and permanently delete or anonymize all other customer data within ninety days after the account is closed or the last transaction is completed."
            }
          ]
        }
      ]
    });

    await page.mouse.move(0, 0);
    await compareScreenshot(page, page.locator(".svc-question__content"), "dropdown-readonly-long-text.png");
  });
});
