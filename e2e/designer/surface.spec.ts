import { Locator } from "playwright";
import { downArrowImageLink, leftArrowImageLink, rigthArrowImageLink, upArrowImageLink } from "../../resources/base64images";
import {
  url,
  test,
  expect,
  setJSON,
  getTabbedMenuItemByText,
  creatorTabPreviewName,
  explicitErrorHandler,
  doDragDrop,
} from "../helper";

const title = "Designer surface";

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(url);
  });

  test("Image question", async ({ page }) => {
    const json = {
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "image",
              "name": "question1",
              "imageLink": upArrowImageLink
            }
          ]
        }
      ]
    };
    const imageQuestionSelector = page.locator(".sd-image__image");
    await setJSON(page, json);
    await page.waitForLoadState("load");

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(imageQuestionSelector).toHaveCount(1);
    await expect(imageQuestionSelector).toHaveClass(/sd-image__image--adaptive/);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientWidth)).toEqual(624);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientHeight)).toEqual(415);

    await imageQuestionSelector.click();
    await expect(page.locator("div [data-name=\"imageHeight\"] input")).toHaveValue("");
    await expect(page.locator("div [data-name=\"imageHeight\"] input").getAttribute("placeholder")).resolves.toEqual("auto");
    await expect(page.locator("div [data-name=\"imageWidth\"] input")).toHaveValue("");
    await expect(page.locator("div [data-name=\"imageWidth\"] input").getAttribute("placeholder")).resolves.toEqual("auto");

    await page.locator(".sd-action[title=\"Hide Panel\"]").click();
    await expect(imageQuestionSelector).toHaveCount(1);
    await expect(imageQuestionSelector).toHaveClass(/sd-image__image--adaptive/);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientWidth)).toEqual(624);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientHeight)).toEqual(415);

    await getTabbedMenuItemByText(page, creatorTabPreviewName).click();
    await expect(imageQuestionSelector).toHaveCount(1);
    await expect(imageQuestionSelector).toHaveClass(/sd-image__image--adaptive/);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientWidth)).toEqual(640);
    await expect(await imageQuestionSelector.evaluate((el: HTMLElement) => el.clientHeight)).toEqual(426);
  });

  test("Check scrollbar is not appear when width mode is responsive", async ({ page }) => {
    const json = {
      widthMode: "responsive",
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "text",
              "name": "text",
            }
          ]
        }
      ]
    };
    await setJSON(page, json);
    const rootSelector = page.locator(".svc-tab-designer");
    const verticalScrollWidth = 12;
    const rootOffsetWidth = await rootSelector.evaluate((el: HTMLElement) => el.offsetWidth);
    const rootScrollWidth = await rootSelector.evaluate((el: HTMLElement) => el.scrollWidth);
    await page.setViewportSize({ width: 1920, height: 1080 });
    expect(rootOffsetWidth - rootScrollWidth).toBeLessThanOrEqual(verticalScrollWidth);
  });

  test("Check imagepicker add/delete items not raises errors and works fine: #3203", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await setJSON(page, {
      elements: [
        {
          name: "q1",
          type: "imagepicker",
          choices: [
            { "value": "left", "imageLink": leftArrowImageLink },
            { "value": "down", "imageLink": downArrowImageLink },
            { "value": "up", "imageLink": upArrowImageLink },
            { "value": "right", "imageLink": rigthArrowImageLink },
          ]
        }
      ]
    });
    await page.waitForLoadState("load");

    await explicitErrorHandler(page);
    await page.locator(".svc-question__content").click();
    await page.locator(".spg-panel__title--expandable").getByText("Choice Options").click();
    await page.locator(".sd-action[title='Add choice']").filter({ visible: true }).click();
    await page.locator(".spg-matrixdynamic tr:last-of-type .sd-action--alert").click();
    await expect(page.locator(".sd-imagepicker > *:not(svc-image-item-value)")).toHaveCount(6);
  });

  test("Check imagepicker add/delete items style", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await explicitErrorHandler(page);
    await setJSON(page, {
      elements: [{
        type: "imagepicker", name: "q1", choices: [
          { "value": "lion", "imageLink": "lion.jpg" },
          { "value": "giraffe", "imageLink": "lion.jpg" }
        ]
      }]
    });

    await page.locator(".svc-image-item-value-controls .sd-action--alert").first().click();
    await expect(page.locator(".svc-tab-designer .svc-image-item-value--new")).toBeVisible();
    await page.locator(".svc-image-item-value-wrapper").filter({ visible: true }).nth(1).locator(".svc-choose-file-input").setInputFiles("../../resources/logo.jpg");
    await page.waitForLoadState("load");
    await page.locator(".svc-image-item-value-controls button.sd-action").first().click();
  });

  test("Image picker items stay within a narrow design surface", async ({ page }) => {
    // The picker has to be narrower than minImageWidth (200px) to reproduce #8319
    await page.setViewportSize({ width: 1300, height: 900 });
    await explicitErrorHandler(page);
    await setJSON(page, {
      elements: [{
        type: "checkbox",
        name: "q1",
        choices: ["Item 1", "Item 2", "Item 3"]
      }, {
        type: "panel",
        name: "panel1",
        startWithNewLine: false,
        elements: [{
          type: "imagepicker",
          name: "q2",
          choices: [
            { value: "left", imageLink: leftArrowImageLink },
            { value: "right", imageLink: rigthArrowImageLink }
          ],
          imageFit: "cover"
        }]
      }]
    });

    const root = page.locator(".sd-imagepicker").filter({ visible: true });
    const wrappers = page.locator(".svc-image-item-value-wrapper").filter({ visible: true });
    const images = root.locator("img");
    await expect(wrappers).toHaveCount(3);
    await expect(images).toHaveCount(2);

    await expect(async () => {
      const rootWidth = await root.evaluate((element) => element.getBoundingClientRect().width);
      expect(rootWidth).toBeLessThan(200);

      const wrapperWidths = await wrappers.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().width));
      expect(Math.max(...wrapperWidths)).toBeLessThanOrEqual(rootWidth + 1);

      // The default minImageHeight is 133px
      const imageHeights = await images.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
      expect(Math.min(...imageHeights)).toBeGreaterThanOrEqual(132);
    }).toPass({ timeout: 5000 });
  });

  test("Check imagepicker add/delete - 5817", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await explicitErrorHandler(page);
    await setJSON(page, {
      elements: [{
        type: "imagepicker", name: "q1", choices: [
          { "value": "lion", "imageLink": "lion.jpg" },
          { "value": "giraffe", "imageLink": "lion.jpg" }
        ]
      }]
    });
    await page.evaluate(() => {
      const creator = (window as any).creator;
      creator.selectElement(creator.survey.getQuestionByName("q1"));
    });
    await expect(page.locator(".svc-tab-designer .svc-image-item-value--new")).toBeVisible();
    await page.locator(".svc-image-item-value-controls button.sd-action").last().click();
    await page.locator(".svc-image-item-value--new").filter({ visible: true }).locator(".svc-choose-file-input").setInputFiles("../../resources/logo.jpg");
    await page.waitForLoadState("load");

    await expect(page.locator(".svc-image-item-value").nth(2).locator("img").getAttribute("src")).resolves.toBeTruthy();
    await page.locator(".svc-image-item-value-controls .sd-action--alert").nth(2).click();
    await expect(page.locator(".svc-image-item-value").nth(2)).toHaveClass(/svc-image-item-value--new/);
    await expect(page.locator(".svc-tab-designer .svc-image-item-value--new")).toBeVisible();
    await page.locator(".svc-image-item-value-controls button.sd-action").last().click();
    await page.locator(".svc-image-item-value--new").filter({ visible: true }).locator(".svc-choose-file-input").setInputFiles("../../resources/logo.jpg");
    await page.waitForLoadState("load");

    await expect(page.locator(".svc-image-item-value").nth(2).locator("img").getAttribute("src")).resolves.toBeTruthy();
  });

  test("Check imagepicker delete item", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await explicitErrorHandler(page);
    await setJSON(page, {
      elements: [{
        type: "imagepicker", name: "q1", choices: [
          { "value": "lion", "imageLink": "lion.jpg" },
          { "value": "giraffe", "imageLink": "lion.jpg" }
        ]
      }]
    });

    await expect(page.locator(".svc-image-item-value-controls .sd-action--alert")).toHaveCount(2);
    await expect(page.locator(".svc-image-item-value:not(.svc-image-item-value--new)")).toHaveCount(2);

    await page.locator(".svc-image-item-value-controls .sd-action--alert").first().click();
    await expect(page.locator(".svc-image-item-value-controls .sd-action--alert")).toHaveCount(1);
    await expect(page.locator(".svc-image-item-value:not(.svc-image-item-value--new)")).toHaveCount(1);
  });

  test("Check imagepicker add/delete files title", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await explicitErrorHandler(page);
    await setJSON(page, {
      elements: [{
        type: "imagepicker", name: "q1", choices: [
          { "value": "lion", "imageLink": "lion.jpg" }
        ]
      }]
    });

    expect(await page.locator(".svc-image-item-value-wrapper svg title").nth(0).textContent()).toEqual("Select a file");
    expect(await page.locator(".svc-image-item-value-wrapper svg title").nth(1).textContent()).toEqual("Remove the file");
  });

  test("Focus on new panel added", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const EmptyPage = page.locator("[data-sv-drop-target-survey-element='newGhostPage']").first();
    const PanelItem = page.locator("[aria-label='Panel']");

    await doDragDrop({ page, element: PanelItem, target: EmptyPage, options: { steps: 10 } });

    const panelSelector = page.locator(".svc-question__content--panel");
    await expect(panelSelector).toBeFocused();
  });

  test("Focus on new html question added", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const EmptyPage = page.locator("[data-sv-drop-target-survey-element='newGhostPage']").first();
    const HTMLItem = page.locator("[aria-label='HTML']");

    await doDragDrop({ page, element: HTMLItem, target: EmptyPage, options: { steps: 10 } });

    const panelSelector = page.locator(".svc-question__content--html");
    await expect(panelSelector).toBeFocused();
  });

  test.describe(() => {
    // Load the page at this size instead of resizing it. After a resize to this width, the tab bar measures its space
    // before the property grid collapses into a flyout, so for a frame it moves Logic, JSON Editor and Translations
    // into its "..." menu, and a Tab pressed then focuses that menu.
    test.use({ viewport: { width: 1000, height: 1000 } });

    test("Checks the editor focused state when opening grid properties by keyboard navigation on small screens.", async ({ page }) => {
      await expect(page.getByRole("tab", { name: "Translations" })).toBeVisible();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("tab", { name: "Designer" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("tab", { name: "Preview" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("tab", { name: "Logic" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("tab", { name: "JSON Editor" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("tab", { name: "Translations" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: "Survey settings" })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("textbox", { name: "Survey title" })).toBeFocused();
    });
  });

  test("Check page navigator is visually hidden", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const json = { elements: [{ name: "q1", type: "text" }] };
    await setJSON(page, json);
    await expect(page.locator(".svc-tab-designer__page-navigator")).not.toBeVisible();
  });

  test("Check sidebar shadow height", async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 300 });
    await setJSON(page, {});
    await page.getByRole("button", { name: "Survey settings" }).click();
    const offsetHeight = await page.locator(".svc-side-bar__shadow").evaluate((el: HTMLElement) => el.offsetHeight);
    expect(offsetHeight).toBeLessThanOrEqual(480);
  });

  test("Question adorner - update other rows with lazy rendering on question collapsed", async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 800 });
    const jsonL = {
      "pages": [
        {
          "name": "page1",
          "elements": [
            {
              "type": "imagepicker",
              "name": "question1",
              "choices": [
                { "value": "left", "imageLink": leftArrowImageLink },
                { "value": "down", "imageLink": downArrowImageLink },
                { "value": "up", "imageLink": upArrowImageLink },
                { "value": "right", "imageLink": rigthArrowImageLink },
              ],
              "imageFit": "cover"
            }
          ]
        },
        {
          "name": "page2",
          "elements": [
            {
              "type": "panel",
              "name": "panel1",
              "elements": [
                {
                  "type": "imagepicker",
                  "name": "question2",
                  "choices": [
                    { "value": "left", "imageLink": leftArrowImageLink },
                    { "value": "down", "imageLink": downArrowImageLink },
                    { "value": "up", "imageLink": upArrowImageLink },
                    { "value": "right", "imageLink": rigthArrowImageLink },
                  ],
                  "imageFit": "cover"
                }
              ]
            }
          ]
        }
      ]
    };
    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "always";
    });
    await setJSON(page, jsonL);
    await page.waitForLoadState("load");

    const qContent = page.locator(".svc-question__content");
    const qCollapseButton = page.locator(".svc-question__content .sv-action-bar-item--collapse");
    await expect(qContent).toHaveCount(2);
    await expect(qCollapseButton).toHaveCount(2);

    await qCollapseButton.first().click();
    await expect(qContent).toHaveCount(3);
    await expect(qCollapseButton).toHaveCount(3);
  });

  test("Collapse all and expand all toolbar", async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 1080 });
    const json = {
      elements: [
        { type: "text", name: "question1" },
        { type: "panel", name: "panel1" }
      ]
    };
    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "onhover";
    });
    await setJSON(page, json);
    await expect(page.locator(".svc-page__content--collapsed")).toHaveCount(0);

    await page.locator(".sv-action--collapse-all").click();
    await expect(page.locator(".svc-page__content--collapsed")).toHaveCount(1);

    await page.locator(".sv-sction--expande-all").click();
    await expect(page.locator(".svc-page__content--collapsed")).toHaveCount(0);
  });

  test("Collapse all and expand all toolbar visibility", async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 1080 });
    const json = {
      elements: [
        { type: "text", name: "question1" },
        { type: "panel", name: "panel1" }
      ]
    };
    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "onhover";
    });
    await setJSON(page, json);
    await expect(page.locator(".sv-action--collapse-all")).toHaveCount(1);
    await expect(page.locator(".sv-action--collapse-all")).toBeVisible();
    await expect(page.locator(".sv-sction--expande-all")).toHaveCount(1);
    await expect(page.locator(".sv-sction--expande-all")).toBeVisible();

    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "never";
    });
    await expect(page.locator(".sv-action--collapse-all")).not.toBeVisible();
    await expect(page.locator(".sv-sction--expande-all")).not.toBeVisible();
  });

  test("Check page adorner state is restored after shrink and stretch", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const json = {
      widthMode: "responsive",
      "pages": [
        {
          "name": "page1",
          "elements": [
            { "type": "text", "name": "text" }
          ]
        }
      ]
    };
    await setJSON(page, json);

    const duplicateAction = page.locator(".svc-page__content-actions .sv-action--duplicate .sd-action__title");
    await page.locator(".svc-page").first().click({ position: { x: 3, y: 3 } });
    await expect(duplicateAction).toBeVisible();

    await page.setViewportSize({ width: 500, height: 1080 });
    await expect(duplicateAction).not.toBeVisible();

    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(duplicateAction).toBeVisible();
  });

  test("Popup position", async ({ page }) => {
    async function setCreatorMarginTop(top: string) {
      await page.evaluate((t: string) => {
        const rootNode = (window as any).creator.rootElement.getRootNode();
        const el = rootNode.getElementById("survey-creator") || rootNode.querySelector(".svc-creator") as HTMLElement;
        if (el) el.style.marginTop = t;
      }, top);
    }

    await setCreatorMarginTop("200px");

    await page.setViewportSize({ width: 1400, height: 900 });
    await setJSON(page, { "elements": [{ "type": "text", "name": "q1" }] });
    await page.getByRole("button", { name: "Survey settings" }).click();
    await page.locator('[data-name="locale"]').click();
    const popupTop = await page.evaluate(() => ((window as any).creator.rootElement.getRootNode().querySelector('[data-name="locale"] .sv-popup__container') as HTMLElement)?.getBoundingClientRect().top ?? 0);
    expect(popupTop).toBeGreaterThanOrEqual(200);
    await setCreatorMarginTop("");
  });

  test("Disabled Input issue", async ({ page }) => {
    //https://github.com/surveyjs/survey-creator/issues/6138
    const qName = "question1";
    const json = { "pages": [{ "name": "page1", "elements": [{ "type": "text", "name": qName }] }] };
    await setJSON(page, json);

    const questionContentClass = "svc-question__content";
    const questionContent = page.locator(`[data-sv-drop-target-survey-element=${qName}]`).locator(`.${questionContentClass}`);
    const questionInput = questionContent.locator(".sd-formbox__input:disabled");

    await questionInput.click({ force: true });
    await expect(questionContent).toHaveClass(/svc-question__content--selected/);
  });

  test("Disabled Textarea issue", async ({ page }) => {
    const qName = "question1";
    const json = { "pages": [{ "name": "page1", "elements": [{ "type": "comment", "name": qName }] }] };
    await setJSON(page, json);

    const questionContentClass = "svc-question__content";
    const questionContent = page.locator(`[data-sv-drop-target-survey-element=${qName}]`).locator(`.${questionContentClass}`);
    const questionInput = questionContent.locator(".sd-formbox__input:disabled");

    await questionInput.click({ force: true });
    await expect(questionContent).toHaveClass(/svc-question__content--selected/);
  });

  async function expectQuestionCollapsedClass(locator: Locator, present = true): Promise<void> {
    if (present) {
      await expect(locator).toHaveClass(/svc-question__content--collapsed/);
    } else {
      await expect(locator).not.toHaveClass(/svc-question__content--collapsed/);
    }
  }

  test("Question adorner double click", async ({ page }) => {
    const json = { "pages": [{ "name": "page1", "elements": [{ "type": "comment", "name": "q" }] }] };
    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "always";
    });
    await setJSON(page, json);
    const questionContent = page.locator(".svc-question__content").first();
    await questionContent.dblclick();
    await expectQuestionCollapsedClass(questionContent, false);

    await page.locator(".svc-required-action").dblclick();
    await expectQuestionCollapsedClass(questionContent, false);

    await page.locator(".sv-action-bar-item--collapse button").first().dblclick();
    await expectQuestionCollapsedClass(questionContent, false);

    await page.locator(".svc-question__content .sv-string-editor").dblclick();
    await expectQuestionCollapsedClass(questionContent, false);

    let height = await questionContent.evaluate((el: HTMLElement) => el.offsetHeight);
    await questionContent.dblclick({ position: { x: 5, y: height - 5 } });
    await expectQuestionCollapsedClass(questionContent, true);

    height = await questionContent.evaluate((el: HTMLElement) => el.offsetHeight);
    await questionContent.dblclick({ position: { x: 5, y: height - 5 } });
    await expectQuestionCollapsedClass(questionContent, false);

    await page.locator(".sd-question__title").dblclick();
    await expectQuestionCollapsedClass(questionContent, true);
    await page.locator(".sd-question__title").dblclick();
    await expectQuestionCollapsedClass(questionContent, false);

    await page.locator(".svc-question__drag-area").nth(0).dblclick();
    await expectQuestionCollapsedClass(questionContent, true);
    await page.locator(".svc-question__drag-area").nth(0).dblclick();
    await expectQuestionCollapsedClass(questionContent, false);
  });

  async function expectPageCollapsedClass(locator: Locator, present = true): Promise<void> {
    if (present) {
      await expect(locator).toHaveClass(/svc-page__content--collapsed/);
    } else {
      await expect(locator).not.toHaveClass(/svc-page__content--collapsed/);
    }
  }

  test("Page adorner double click", async ({ page }) => {
    const json = { "pages": [{ "name": "page1", "elements": [{ "type": "comment", "name": "q" }] }] };
    await page.evaluate(() => {
      (window as any).creator.expandCollapseButtonVisibility = "always";
      (window as any).creator.allowDragPages = true;
    });
    await setJSON(page, json);
    const pageContent = page.locator(".svc-page__content").first();
    await pageContent.dblclick();
    await expectPageCollapsedClass(pageContent, false);

    await page.locator(".svc-page__content-actions .sv-action-bar-item--collapse button").dblclick();
    await expectPageCollapsedClass(pageContent, false);

    await page.locator(".sd-page__title .sv-string-editor").first().dblclick();
    await expectPageCollapsedClass(pageContent, false);

    let height = await pageContent.evaluate((el: HTMLElement) => el.offsetHeight);
    await pageContent.dblclick({ position: { x: 5, y: height - 5 } });
    await expectPageCollapsedClass(pageContent, true);

    height = await pageContent.evaluate((el: HTMLElement) => el.offsetHeight);
    await pageContent.dblclick({ position: { x: 5, y: height - 5 } });
    await expectPageCollapsedClass(pageContent, false);

    const pageBody = page.locator(".sd-body__page").first();
    let width = await pageBody.evaluate((el: HTMLElement) => el.offsetWidth);
    await pageBody.dblclick({ position: { x: width / 2, y: 5 }, force: true });
    await expectPageCollapsedClass(pageContent, true);

    width = await pageBody.evaluate((el: HTMLElement) => el.offsetWidth);
    await pageBody.dblclick({ position: { x: width / 2, y: 5 }, force: true });
    await expectPageCollapsedClass(pageContent, false);

    await page.locator(".svc-page__content > .svc-question__drag-area").first().dblclick();
    await expectPageCollapsedClass(pageContent, true);
    await page.locator(".svc-page__content > .svc-question__drag-area").first().dblclick();
    await expectPageCollapsedClass(pageContent, false);
  });

  test("Page adorner header click - select", async ({ page }) => {
    const json = { "pages": [{ "name": "page1", "elements": [{ "type": "text", "name": "question1" }] }] };
    await setJSON(page, json);

    await page.locator(".svc-page__content-actions").first().click({ position: { x: 50, y: 5 } });
    await expect(page.locator(".svc-page__content").first()).toHaveClass(/svc-page__content--selected/);
  });

  test("Check survey settings button", async ({ page }) => {
    await page.evaluate(() => { (window as any).creator.showOneCategoryInPropertyGrid = true; });
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.setViewportSize({ width: 1600, height: 800 });
    const settingsButton = page.getByRole("button", { name: "Survey settings" });
    await expect(settingsButton).not.toHaveClass(/sd-action--active/);

    await page.getByRole("button", { name: "General" }).click();
    await expect(settingsButton).toHaveClass(/sd-action--active/);
  });

  test("Page container is not a tab stop and is a named group", async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 1000 });
    const json = {
      "title": "Contact Form",
      "description": "Enter your details below",
      "pages": [
        {
          "name": "page1",
          "title": "User Info",
          "description": "User Info Details",
          "elements": [
            { "type": "text", "name": "question1", "isRequired": true },
            { "type": "text", "name": "question2", "visibleIf": "{question1} = 1" },
            {
              "type": "panel",
              "name": "panel1",
              "title": "This is a panel",
              "elements": [
                { "type": "text", "name": "question3" },
                { "type": "boolean", "name": "question4" }
              ]
            }
          ]
        }
      ]
    };
    await setJSON(page, json);
    await page.mouse.move(0, 0);

    const pageContent = page.locator(".svc-page__content:not(.svc-page__content--new)");
    await expect(pageContent).toHaveAttribute("tabindex", "-1");
    await expect(pageContent).toHaveAttribute("role", "group");
    await expect(pageContent).toHaveAttribute("aria-label", "User Info");
    const ghostPageContent = page.locator(".svc-page__content--new");
    await expect(ghostPageContent).toHaveAttribute("tabindex", "-1");
    await expect(ghostPageContent).not.toHaveAttribute("role");
    await expect(ghostPageContent).not.toHaveAttribute("aria-label");

    await page.locator(".svc-tab-designer .sd-description .sv-string-editor").first().focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("textbox", { name: "Page 1" })).toBeFocused();
    await expect(pageContent).toHaveClass(/svc-page__content--selected/);

    await page.evaluate(() => { (window as any).creator.selectElement((window as any).creator.survey, undefined, false); });
    await expect(pageContent).not.toHaveClass(/svc-page__content--selected/);
    await page.locator(".svc-tab-designer .svc-question__content-actions").getByRole("button", { name: "Delete" }).last().focus();
    await page.keyboard.press("Tab");
    const pageDuplicate = pageContent.locator(".svc-page__content-actions").getByRole("button", { name: "Duplicate" });
    await expect(pageDuplicate).toBeFocused();
    await expect(pageContent.locator(".svc-page__content-actions")).toHaveCSS("opacity", "1");
  });
});
