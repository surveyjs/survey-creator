import { urlPresets, test, expect, showPresets, doDragDrop, showCreatorSettings, loadCreatorLocales, toolboxQuestionTypeCount } from "./helper";

const title = "Presets";
async function getRowsInputValues(matrix: any) {
  const values = await matrix.locator("tr input").evaluateAll((inputs: any) =>
    inputs.map((input: any) => (input as HTMLInputElement).value)
  );
  return values;
}
async function getTextsBySelector(selector: string, page: any) {
  return (await page.locator(selector).filter({ visible: true }).allTextContents()).map(t => t.trim());
}
async function getTabsTexts(page: any) {
  return await getTextsBySelector(".svc-tabbed-menu-item", page);
}

async function getToolboxTexts(page: any) {
  return await getTextsBySelector(".svc-toolbox__item-title", page);
}

async function getPropertiesTexts(page: any) {
  return await getTextsBySelector(".spg-checkbox .sd-selectbase__label .sv-string-viewer, .spg-question__title .sv-string-viewer", page);
}

async function getMenuTexts(page: any) {
  return await getTextsBySelector(".sd-menu-item:not(.sd-menu-item--disabled)", page);
}

async function getDropdownTexts(page: any) {
  return await getTextsBySelector(".sd-selectlist__item", page);
}

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.waitForLoadState("networkidle");
    await page.goto(`${urlPresets}`);
    await page.setViewportSize({ width: 1920, height: 1400 });
    // the Languages page lists the creator locales
    await loadCreatorLocales(page);
    await showPresets(page);
  });

  test("Check presets tabs", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Tabs").click();

    const items = page.locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-question--matrixdynamic table").nth(1);
    expect(await getRowsInputValues(items)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await getTabsTexts(page)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);

    await items.locator("tr").nth(1).getByTitle("Delete").click();
    expect(await getRowsInputValues(items)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual(["Preview"]);
    expect(await getTabsTexts(page)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations"]);

    await hidden.locator("tr").nth(0).getByTitle("Add").click();
    expect(await getRowsInputValues(items)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations", "Preview"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await getTabsTexts(page)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations", "Preview"]);
  });

  test("Check presets tabs - drag-drop", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Tabs").click();

    const items = page.locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-question--matrixdynamic table").nth(1);

    expect(await getRowsInputValues(items)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await getTabsTexts(page)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);

    await doDragDrop({ page, element: items.locator("tr").nth(1).locator(".sps-drag-element__svg"), target: hidden, options: { targetPosition: { x: 5, y: 5 } } });
    expect(await getRowsInputValues(items)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual(["Preview"]);
    expect(await getTabsTexts(page)).toEqual(["Designer", "Themes", "Logic", "JSON Editor", "Translations"]);

    await doDragDrop({ page, element: hidden.locator("tr").nth(0).locator(".sps-drag-element__svg"), target: items, options: { targetPosition: { x: 5, y: 5 } } });
    expect(await getRowsInputValues(items)).toEqual(["Preview", "Designer", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await getTabsTexts(page)).toEqual(["Preview", "Designer", "Themes", "Logic", "JSON Editor", "Translations"]);

    await doDragDrop({ page, element: items.locator("tr").nth(1).locator(".sps-drag-element__svg"), target: items.locator("tr").nth(3).locator(".sps-drag-element__svg"), options: { targetPosition: { x: 5, y: 5 } } });
    expect(await getRowsInputValues(items)).toEqual(["Preview", "Themes", "Designer", "Logic", "JSON Editor", "Translations"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await getTabsTexts(page)).toEqual(["Preview", "Themes", "Designer", "Logic", "JSON Editor", "Translations"]);
  });

  test("Check presets tabs - edit", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Tabs").click();
    const items = page.locator(".sps-question--matrixdynamic table").nth(0);

    expect(await getRowsInputValues(items)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);
    expect(await items.locator("tr").nth(0).locator(".sd-action use").nth(0).getAttribute("xlink:href")).toBe("#icon-wrench-24x24");

    await page.getByRole("row", { name: "Designer" }).hover();
    await page.getByRole("row", { name: "Designer" }).getByRole("button", { name: "Edit", exact: true }).click();
    // The dialog focuses its first input 100 ms after it opens; work in it only after that, or the focus moves away
    await expect(page.getByRole("textbox", { name: "Title", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Designer1");
    await page.getByRole("combobox", { name: "Icon name" }).focus();
    await page.locator(".sd-dropdown__input").filter({ has: page.getByRole("combobox", { name: "Icon name" }) }).click();
    await page.getByText("icon-actual-size-24x24").click();
    await page.getByRole("button", { name: "Apply" }).click();
    expect(await items.locator("tr").nth(0).locator(".sd-action use").nth(0).getAttribute("xlink:href")).toBe("#icon-actual-size-24x24");
    expect(await getRowsInputValues(items)).toEqual(["Designer1", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);

    await page.getByRole("row", { name: "Designer1" }).hover();
    await expect(page.getByRole("row", { name: "Designer1" }).getByRole("button", { name: "Edit", exact: true })).toBeVisible();
    await page.getByRole("row", { name: "Designer1" }).getByRole("button", { name: "Edit", exact: true }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).waitFor({ state: "visible" });
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Apply" }).click();
    expect(await items.locator("tr").nth(0).locator(".sd-action use").nth(0).getAttribute("xlink:href")).toBe("#icon-wrench-24x24");
    expect(await getRowsInputValues(items)).toEqual(["Designer", "Preview", "Themes", "Logic", "JSON Editor", "Translations"]);
  });

  test("Check presets toolbox", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Toolbox").click();
    expect((await getToolboxTexts(page)).slice(0, 3)).toEqual(["Radio Button Group", "Rating Scale", "Slider"]);

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);
    await items.getByRole("row", { name: "Choice Questions" }).hover();
    await items.getByRole("row", { name: "Choice Questions" }).getByTitle("Expand").click();
    await items.getByRole("row", { name: "Slider" }).getByRole("button", { name: "More", exact: true }).click();
    await items.getByText("Remove from Toolbox").click();
    expect((await getToolboxTexts(page)).slice(0, 3)).toEqual(["Radio Button Group", "Rating Scale", "Checkboxes"]);

    await hidden.getByRole("button", { name: "More" }).nth(0).click();
    await hidden.getByRole("menuitem", { name: "Text Input Questions" }).locator("span").click();
    expect((await getToolboxTexts(page)).slice(9, 15)).toEqual(["Single-Line Input", "Date and Time", "Long Text", "Rich Text", "Multiple Textboxes", "Slider"]);

    await items.getByRole("button", { name: "Collapse" }).click();
    await items.getByRole("button", { name: "Delete" }).nth(2).click();
    expect((await getToolboxTexts(page)).slice(14, 16)).toEqual(["Slider", "Single-Select Matrix"]);

    await hidden.getByRole("button", { name: "More" }).last().click();
    await hidden.getByText("Move to new category").click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Containers1");
    await page.getByRole("button", { name: "Cancel" }).click();
    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Matrix Questions", "Misc"]);

    await hidden.getByRole("button", { name: "More" }).last().click();
    await hidden.getByText("Move to new category").click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Containers2");
    await page.getByRole("button", { name: "Apply" }).click();
    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Matrix Questions", "Misc", "Containers2"]);
    expect((await getToolboxTexts(page)).slice(23, 24)).toEqual(["Dynamic Panel"]);

  });

  test("Check presets toolbox - drag-drop categories", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Toolbox").click();
    expect((await getToolboxTexts(page)).slice(0, 3)).toEqual(["Radio Button Group", "Rating Scale", "Slider"]);

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);

    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Containers", "Matrix Questions", "Misc"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect((await getToolboxTexts(page)).slice(0, 4)).toEqual(["Radio Button Group", "Rating Scale", "Slider", "Checkboxes"]);

    await doDragDrop({ page, element: items.locator("tr").filter({ visible: true }).nth(2).locator(".sps-drag-element__svg"), target: items.locator("tr").filter({ visible: true }).nth(0).locator(".sps-drag-element__svg"), options: { targetPosition: { x: 5, y: 5 } } });
    expect(await getRowsInputValues(items)).toEqual(["Containers", "Choice Questions", "Text Input Questions", "Matrix Questions", "Misc"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect((await getToolboxTexts(page)).slice(0, 4)).toEqual(["Panel", "Dynamic Panel", "Radio Button Group", "Rating Scale"]);
  });

  test("Check presets toolbox - drag-drop items", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Toolbox").click();
    expect((await getToolboxTexts(page)).slice(0, 3)).toEqual(["Radio Button Group", "Rating Scale", "Slider"]);

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);
    await items.getByRole("row", { name: "Choice Questions" }).hover();
    await items.getByRole("row", { name: "Choice Questions" }).getByTitle("Expand").click();
    await doDragDrop({ page, element: items.getByRole("row", { name: "Slider" }).locator(".sps-drag-element__svg"), target: hidden, options: { targetPosition: { x: 5, y: 5 } } });

    expect((await getToolboxTexts(page)).slice(0, 3)).toEqual(["Radio Button Group", "Rating Scale", "Checkboxes"]);

    await items.getByRole("row", { name: "Text Input Questions" }).getByTitle("Expand").click();
    await doDragDrop({ page, element: hidden.getByRole("row", { name: "Slider" }).locator(".sps-drag-element__svg"), target: items.getByRole("row", { name: "Multiple Textboxes" }), options: { targetPosition: { x: 25, y: 25 } } });

    expect((await getToolboxTexts(page)).slice(9, 15)).toEqual(["Single-Line Input", "Date and Time", "Long Text", "Rich Text", "Slider", "Multiple Textboxes"]);

    await doDragDrop({ page, element: items.getByRole("row", { name: "Long Text" }).locator(".sps-drag-element__svg"), target: items.getByRole("row", { name: "Ranking" }), options: { targetPosition: { x: 5, y: 5 } } });
    expect((await getToolboxTexts(page)).slice(7, 13)).toEqual(["Image Picker", "Long Text", "Ranking", "Single-Line Input", "Date and Time", "Rich Text"]);

    await items.getByRole("row", { name: "Rating" }).getByTitle("Expand").click();
    await doDragDrop({ page, element: items.getByRole("row", { name: "Slider" }).locator(".sps-drag-element__svg"), target: items.getByRole("row", { name: "Stars" }) });
    await page.locator(".svc-toolbox__item-submenu-button").nth(0).hover();
    expect(await page.locator(".svc-toolbox-subtypes .sv-popup__container").filter({ visible: true })).toBeVisible();
    expect((await page.locator(".svc-toolbox__item-subtype").filter({ visible: true }).allTextContents()).map(t => t.trim())).toEqual(["Labels", "Stars", "Slider", "Smileys"]);
  });

  test("Check presets toolbox - edit category", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Toolbox").click();
    const items = page.locator(".sps-question--matrixdynamic table").nth(0);

    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Containers", "Matrix Questions", "Misc"]);

    await page.getByRole("row", { name: "Containers" }).hover();
    await page.getByRole("row", { name: "Containers" }).getByRole("button", { name: "Edit", exact: true }).click();
    // Target the popup's Title field by data-name rather than accessible name: the edit popup and the
    // main presets survey are two un-namespaced SurveyModels, and on Angular (where renderedIdSuffix
    // is disabled) their aria-labelledby ids collide, so the field's accessible name resolves to the
    // main survey's title ("Toolbox") instead of "Title".
    await page.locator(".sps-popup [data-name='title'] input").fill("Containers1");
    await page.getByRole("button", { name: "Apply" }).click();
    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Containers1", "Matrix Questions", "Misc"]);

    await page.getByRole("row", { name: "Containers1" }).hover();
    await expect(page.getByRole("row", { name: "Containers1" }).getByRole("button", { name: "Edit", exact: true })).toBeVisible();
    await page.getByRole("row", { name: "Containers1" }).getByRole("button", { name: "Edit", exact: true }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).waitFor({ state: "visible" });
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Apply" }).click();
    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Containers", "Matrix Questions", "Misc"]);
  });

  test("Check presets toolbox - custom category and custom item", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Toolbox").click();
    const items = page.locator(".sps-question--matrixdynamic").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic").nth(0);

    expect(await getRowsInputValues(items)).toEqual(["Choice Questions", "Text Input Questions", "Containers", "Matrix Questions", "Misc"]);
    await page.getByRole("button", { name: "New Category" }).click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Name" }).fill("custom");
    await page.getByRole("textbox", { name: "Name" }).blur();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Custom");
    await page.getByRole("textbox", { name: "Title", exact: true }).blur();
    await expect(page.getByRole("textbox", { name: "Title", exact: true })).toHaveValue("Custom");
    await page.getByRole("button", { name: "Apply" }).click();
    await page.getByRole("row", { name: "Custom" }).hover();
    await page.getByRole("row", { name: "Custom" }).getByTitle("Expand").click();

    await items.getByRole("button", { name: "Add new item" }).click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Custom 1");
    await page.getByRole("textbox", { name: "Title", exact: true }).blur();
    await expect(page.getByRole("textbox", { name: "Title", exact: true })).toHaveValue("Custom 1");
    await page.getByRole("combobox", { name: "Icon name" }).focus();
    await page.getByRole("combobox", { name: "Icon name" }).click();
    await page.getByText("icon-arrowleft-16x16").click();
    await page.getByRole("textbox", { name: "JSON object to apply when users select this toolbox item", exact: true }).fill("{\"type\": \"text\"}");
    await page.getByRole("textbox", { name: "JSON object to apply when users select this toolbox item", exact: true }).blur();
    await page.getByRole("button", { name: "Apply" }).click();
    expect(await items.locator(".sd-table__cell-action--icon-action svg use").filter({ visible: true }).nth(1).getAttribute("xlink:href")).toBe("#icon-arrowleft-16x16");
    expect(await page.locator(".svc-toolbox__item-title").filter({ visible: true }).nth(toolboxQuestionTypeCount)).toHaveText("Custom 1");
    expect(await page.locator(".svc-toolbox__item").filter({ visible: true }).nth(toolboxQuestionTypeCount).locator("svg use").nth(0).getAttribute("xlink:href")).toBe("#icon-arrowleft-16x16");

    await hidden.getByRole("button", { name: "Add new item" }).click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Custom 2");
    await expect(page.getByRole("textbox", { name: "Title", exact: true })).toHaveValue("Custom 2");
    await page.getByRole("textbox", { name: "Title", exact: true }).blur();
    await page.getByRole("combobox", { name: "Icon name" }).focus();
    await page.getByRole("combobox", { name: "Icon name" }).click();
    await page.getByRole("option", { name: "icon-arrowright-16x16" }).click();
    await page.getByRole("textbox", { name: "JSON object to apply when users select this toolbox item", exact: true }).fill("{\"type\": \"text\"}");
    await page.getByRole("textbox", { name: "JSON object to apply when users select this toolbox item", exact: true }).blur();
    await page.getByRole("button", { name: "Apply" }).click();
    expect(await hidden.locator("tr").nth(0).locator(".sd-action use").nth(0).getAttribute("xlink:href")).toBe("#icon-arrowright-16x16");
  });

  test("Check presets Property Grid", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Property Grid").click();
    expect((await getPropertiesTexts(page)).slice(0, 3)).toEqual(["Survey title", "Survey description", "Make the title and description visible"]);

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);
    await items.getByRole("row", { name: "General" }).getByTitle("Expand").click();
    await items.getByRole("row", { name: "Survey description" }).hover();
    await items.getByRole("row", { name: "Survey description" }).getByRole("button", { name: "More", exact: true }).click();
    await items.getByText("Remove from properties").click();
    expect((await getPropertiesTexts(page)).slice(0, 3)).toEqual(["Survey title", "Make the title and description visible", "Make the survey read-only"]);

    await hidden.getByRole("button", { name: "More" }).nth(0).click();
    await hidden.getByRole("menuitem", { name: "Data" }).locator("span").click();
    await page.locator(".svc-sidebar-tabs").getByTitle("Data").click();
    expect((await getPropertiesTexts(page)).slice(0, 5)).toEqual([
      "Clear hidden question values",
      "Update input field values",
      "Auto-save survey progress on page change",
      "Save the \"Other\" option value as a separate property",
      "Survey description",]);

    expect(await page.locator(".svc-sidebar-tabs").getByTitle("Data")).toBeVisible();
    await items.getByRole("button", { name: "Collapse" }).click();
    await items.getByRole("row", { name: "Data" }).getByRole("button", { name: "Delete" }).click();
    expect(await page.locator(".svc-sidebar-tabs").getByTitle("Data")).toBeHidden();

    await hidden.getByRole("button", { name: "More" }).first().click();

    expect(await page.locator(".svc-sidebar-tabs").getByTitle("category1")).toBeHidden();
    await hidden.getByText("Move to new category").click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Apply" }).click();
    expect(await page.locator(".svc-sidebar-tabs").getByTitle("category1")).toBeVisible();
    await page.locator(".svc-sidebar-tabs").getByTitle("category1").click();
    expect((await getPropertiesTexts(page))).toEqual([
      "Clear hidden question values"]);
  });

  test("Check presets Property Grid - drag-drop categories", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Property Grid").click();
    expect(await page.locator(".svc-sidebar-tabs .svc-sidebar-tabs__item .sd-action").nth(1).getAttribute("title")).toBe("General");
    expect(await page.locator(".svc-sidebar-tabs .svc-sidebar-tabs__item .sd-action").nth(2).getAttribute("title")).toBe("Logo in the Survey Header");

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);

    expect((await getRowsInputValues(items)).slice(0, 4)).toEqual(["General", "Logo in the Survey Header", "Navigation", "Question Settings"]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect((await getPropertiesTexts(page)).slice(0, 4)).toEqual([
      "Survey title",
      "Survey description",
      "Make the title and description visible",
      "Make the survey read-only",]);

    await doDragDrop({ page, element: items.locator("tr").filter({ visible: true }).nth(2).locator(".sps-drag-element__svg"), target: items.locator("tr").filter({ visible: true }).nth(0).locator(".sps-drag-element__svg"), options: { targetPosition: { x: 5, y: 5 } } });
    expect((await getRowsInputValues(items)).slice(0, 4)).toEqual(["Navigation",
      "General",
      "Logo in the Survey Header",
      "Question Settings",]);
    expect(await getRowsInputValues(hidden)).toEqual([]);
    expect(await page.locator(".svc-sidebar-tabs .svc-sidebar-tabs__item .sd-action").nth(1).getAttribute("title")).toBe("Navigation");
    expect(await page.locator(".svc-sidebar-tabs .svc-sidebar-tabs__item .sd-action").nth(2).getAttribute("title")).toBe("General");
  });

  test("Check presets Property Grid - drag-drop items", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Property Grid").click();
    await page.locator(".svc-sidebar-tabs").getByTitle("Logo in the Survey Header").click();
    expect(await getPropertiesTexts(page)).toEqual(["Survey logo", "Logo width", "Logo height", "Logo fit"]);

    const items = page.locator(".sps-row--multiple > div").nth(0).locator(".sps-question--matrixdynamic table").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic table").nth(0);
    await items.getByRole("row", { name: "Logo in the Survey Header" }).getByTitle("Expand").click();
    await doDragDrop({ page, element: items.getByRole("row", { name: "Logo height" }).locator(".sps-drag-element__svg"), target: hidden, options: { targetPosition: { x: 5, y: 5 } } });

    expect(await getPropertiesTexts(page)).toEqual(["Survey logo", "Logo width", "Logo fit"]);

    await doDragDrop({ page, element: items.getByRole("row", { name: "Logo fit" }).locator(".sps-drag-element__svg"), target: items.getByRole("row", { name: "Survey logo" }), options: { targetPosition: { x: 5, y: 5 } } });
    expect(await getPropertiesTexts(page)).toEqual(["Logo fit", "Survey logo", "Logo width"]);

    await items.getByRole("row", { name: "General" }).getByTitle("Expand").click();
    await doDragDrop({ page, element: hidden.getByRole("row", { name: "Logo height" }).locator(".sps-drag-element__svg"), target: items.getByRole("row", { name: "Survey title" }), options: { targetPosition: { x: 25, y: 25 } } });

    await page.locator(".svc-sidebar-tabs").getByTitle("General").click();

    expect((await getPropertiesTexts(page)).slice(0, 3)).toEqual(["Logo height", "Survey title", "Survey description"]);
  });

  test("Check presets Property Grid - edit category", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Property Grid").click();
    const items = page.locator(".sps-question--matrixdynamic table").nth(0);

    expect((await getRowsInputValues(items)).slice(0, 4)).toEqual(["General", "Logo in the Survey Header", "Navigation", "Question Settings"]);

    await page.getByRole("row", { name: "Navigation" }).hover();
    await page.getByRole("row", { name: "Navigation" }).getByRole("button", { name: "Edit", exact: true }).click();
    // The dialog focuses its first input 100 ms after it opens; work in it only after that, or the focus moves away
    await expect(page.getByRole("textbox", { name: "Title", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Navigation1");
    await page.getByRole("combobox", { name: "Icon name" }).focus();
    await page.locator(".sd-dropdown__input").filter({ has: page.getByRole("combobox", { name: "Icon name" }) }).click();
    await page.getByText("icon-more-24x24").click();
    await page.getByRole("button", { name: "Apply" }).click();
    expect((await getRowsInputValues(items)).slice(0, 4)).toEqual(["General", "Logo in the Survey Header", "Navigation1", "Question Settings"]);
    expect(await items.locator(".sd-table__cell-action--icon-action svg use").filter({ visible: true }).nth(5).getAttribute("xlink:href")).toBe("#icon-more-24x24");
    expect(await page.locator(".svc-sidebar-tabs__item svg use").filter({ visible: true }).nth(3).getAttribute("xlink:href")).toBe("#icon-more-24x24");

    await page.getByRole("row", { name: "Navigation1" }).hover();
    await expect(page.getByRole("row", { name: "Navigation1" }).getByRole("button", { name: "Edit", exact: true })).toBeVisible();
    await page.getByRole("row", { name: "Navigation1" }).getByRole("button", { name: "Edit", exact: true }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).waitFor({ state: "visible" });
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Reset" }).click();
    await page.locator(".sv-popup").filter({ visible: true }).getByRole("button", { name: "Apply" }).click();
    expect((await getRowsInputValues(items)).slice(0, 4)).toEqual(["General", "Logo in the Survey Header", "Navigation", "Question Settings"]);
    expect(await items.locator(".sd-table__cell-action--icon-action svg use").filter({ visible: true }).nth(5).getAttribute("xlink:href")).toBe("#icon-pg-navigation-24x24");
    expect(await page.locator(".svc-sidebar-tabs__item svg use").filter({ visible: true }).nth(3).getAttribute("xlink:href")).toBe("#icon-pg-navigation-24x24");
  });

  test("Check presets Property Grid - custom category", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").nth(1).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Property Grid").click();
    const items = page.locator(".sps-question--matrixdynamic").nth(0);
    const hidden = page.locator(".sps-row--multiple > div").nth(1).locator(".sps-question--matrixdynamic").nth(0);

    expect((await getRowsInputValues(items)).slice(-3)).toEqual(["Validation", "\"Thank You\" Page", "Quiz Mode"]);
    await page.getByRole("button", { name: "New Category" }).click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Name" }).fill("custom");
    await page.getByRole("textbox", { name: "Title", exact: true }).fill("Custom");
    await page.getByRole("combobox", { name: "Icon name" }).focus();
    await page.getByRole("combobox", { name: "Icon name" }).click();
    await page.getByText("icon-more-24x24").click();
    await page.getByRole("button", { name: "Apply" }).click();

    await items.getByRole("row", { name: "Pages" }).getByRole("button", { name: "Delete" }).click();
    await page.getByRole("row", { name: "Custom" }).getByTitle("Expand").click();
    await doDragDrop({
      page,
      element: hidden.getByRole("row", { name: "Pages" }).locator(".sps-drag-element__svg"),
      target: items.getByText("Drag properties here to show them"),
      options: { targetPosition: { x: 25, y: 25 } }
    });

    expect(await page.locator(".svc-sidebar-tabs").getByTitle("Custom")
      .locator("svg use").filter({ visible: true }).getAttribute("xlink:href")).toBe("#icon-more-24x24");

    await page.locator(".svc-sidebar-tabs").getByTitle("Custom").click();
    expect(await getPropertiesTexts(page)).toEqual(["Pages"]);
  });

  test("Hide default preset", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Advanced", "Expert", "Default configuration", "Manage presets..."]);
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Manage presets...").click();
    await page.locator(".sps-table__cell--actions .sd-action").nth(1).click();

    await page.getByRole("button", { name: "Save" }).click();

    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Expert", "Default configuration", "Manage presets..."]);
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Quit" }).click();

    await showCreatorSettings(page);
    await page.getByText("Expert").click();

    expect(await getDropdownTexts(page)).toEqual(["Basic", "Expert"]);
  });

  test("Add custom preset", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Advanced", "Expert", "Default configuration", "Manage presets..."]);
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Manage presets...").click();
    await page.getByText("Add new preset").click();
    await page.getByRole("textbox", { name: "presetName" }).fill("MyPreset");
    await page.getByRole("button", { name: "Add" }).nth(1).click();
    const items = page.locator(".sv-popup__container table").nth(0);
    expect(await getRowsInputValues(items)).toEqual(["Basic", "Advanced", "Expert", "MyPreset"]);
    await page.getByRole("button", { name: "Save" }).click();

    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Advanced", "Expert", "MyPreset", "Default configuration", "Manage presets..."]);
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Quit" }).click();

    await showCreatorSettings(page);
    await page.getByText("Expert").click();

    expect(await getDropdownTexts(page)).toEqual(["Basic", "Advanced", "Expert", "MyPreset"]);
  });

  test("Delete current custom preset in list editor switches to Basic", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Manage presets...").click();
    await page.getByText("Add new preset").click();
    await page.getByRole("textbox", { name: "presetName" }).fill("MyPreset");
    await page.getByRole("button", { name: "Add" }).nth(1).click();
    await page.getByRole("button", { name: "Save" }).click();

    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Expert" }).click();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Advanced", "Expert", "MyPreset", "Default configuration", "Manage presets..."]);
    await page.locator(".sd-menu-item").filter({ hasText: "MyPreset" }).click();
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "MyPreset" }).click();

    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Manage presets...").click();
    const items = page.locator(".sv-popup__container table").nth(0);
    expect(await getRowsInputValues(items)).toContain("MyPreset");

    await page.getByRole("button", { name: "Delete" }).click();

    await page.getByRole("button", { name: "Delete" }).nth(1).click();
    expect(await getRowsInputValues(items)).toEqual(["Basic", "Advanced", "Expert"]);
    await page.getByRole("button", { name: "Save" }).click();

    await expect(page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Basic" })).toBeVisible();
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Basic" }).click();
    await expect(page.locator(".sd-menu-item--selected").filter({ hasText: "Basic" })).toBeVisible();
    expect(await getMenuTexts(page)).toEqual(["Basic", "Advanced", "Expert", "Default configuration", "Manage presets..."]);
  });

  test("Check presets quit confirmation dialog", async ({ page }) => {
    await page.getByText("Dansk").click();
    await page.getByRole("button", { name: "Quit" }).click();
    await expect(page.locator(".svc-creator-confirm-dialog .sv-popup__container")).toContainText("Return to Survey Creator?");

    await page.locator(".sv-popup__close-button").click();
    await page.getByRole("button", { name: "Quit" }).click();
    await expect(page.locator(".svc-creator-confirm-dialog .sv-popup__container")).toContainText("Return to Survey Creator?");
    await page.getByRole("button", { name: "Save and exit" }).click();
    await expect(page.locator(".svc-creator-popup").filter({ visible: true })).toContainText("Save Preset As");

    await page.locator("[data-name=presetName] input").fill("MyPreset2");
    await page.getByText('Create "MyPreset2"').click();
    await page.getByRole("button", { name: "Save", exact: true }).click();
  });

  test("Save as shows 'Create preset' text for new preset name", async ({ page }) => {
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Edit" }).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Save as...").click();
    await page.locator(".sd-dropdown__filter-string-input").nth(-1).fill("MyNewPreset");
    await expect(page.getByText("Create \"MyNewPreset\" preset")).toBeVisible();
  });

  test("Check presets import confirmation dialog when unsaved changes exist", async ({ page }) => {
    await page.getByText("Dansk").click();

    await page.locator(".sps-navigation-bar .sd-action").nth(2).click();
    await page.locator(".sd-menu-list__container").filter({ visible: true }).getByText("Import").click();
    await expect(page.locator(".svc-creator-confirm-dialog .sv-popup__container")).toContainText("Import a new preset?");

    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.locator(".svc-creator-confirm-dialog .sv-popup__container")).toBeHidden();
  });

  test("Hide action popup after scroll content", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 900 });
    const visiblePopups = page.locator(".sv-popup__container").filter({ visible: true });

    expect(await visiblePopups.count()).toBe(0);
    await page.locator(".sps-navigation-bar .sd-action").filter({ hasText: "Languages" }).click();
    await expect(visiblePopups).toHaveCount(1);

    await page.locator(".svc-tab-designer > .sv-scroll__wrapper > .sv-scroll__scrollbar").first().evaluate((el) => el.scrollBy(2, 200));
    await expect(visiblePopups).toHaveCount(0);
  });

  test("Hide dropdown popup after scroll content", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 900 });
    const visiblePopups = page.locator(".sv-popup__container").filter({ visible: true });

    expect(await visiblePopups.count()).toBe(0);
    await page.locator("[data-name='languages_creator']").getByRole("button", { name: "Select", exact: true }).click();
    await expect(visiblePopups).toHaveCount(1);

    await page.locator(".svc-tab-designer > .sv-scroll__wrapper > .sv-scroll__scrollbar").first().evaluate((el) => el.scrollBy(2, 200));
    await expect(visiblePopups).toHaveCount(0);
  });
});
