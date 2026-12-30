import { Locator, Page } from "@playwright/test";
import {
  url, test, expect, setJSON, getTabbedMenuItemByText, creatorTabLogicName
} from "../helper";

const title = "Property grid: expression editor";

const json = {
  elements: [
    { type: "radiogroup", name: "q1", title: "Favorite fruit", choices: ["apple", "banana", "cherry"] },
    { type: "text", name: "q2" }
  ]
};

// selects q2, a text question, and shows its Conditions
async function openVisibleIf(page: Page, creatorOptions: Record<string, unknown> = {}, surveyJson: object = json): Promise<Locator> {
  await page.goto(url);
  await page.evaluate(([surveyJson, creatorOptions]) => {
    const creator = window["creator"];
    creator.propertyGridNavigationMode = "buttons";
    creator.expressionsValidateVariables = true;
    Object.keys(creatorOptions).forEach(key => creator[key] = creatorOptions[key]);
    creator.JSON = surveyJson;
  }, [surveyJson, creatorOptions] as const);
  await page.locator("[data-sv-drop-target-survey-element='q2'] .svc-question__content").click();
  await page.getByTitle("Conditions").click();
  return getEditor(page);
}
function getEditorBox(page: Page): Locator {
  return page.locator(".spg-question[data-name='visibleIf']");
}
function getEditor(page: Page): Locator {
  return getEditorBox(page).getByRole("textbox", { name: "Make the question visible if" });
}
// survey-core hides a popup with display: none
function getSuggestions(root: Locator): Locator {
  return root.locator(".sv-popup.svc-expression-editor__suggestions .sv-popup__container");
}
function getPicker(root: Locator): Locator {
  return root.locator(".sv-popup.svc-expression-editor__picker-popup .sv-popup__container").filter({ visible: true });
}
function getErrors(page: Page): Locator {
  return getEditorBox(page).locator(".sd-element__erbox");
}
function getSelection(editor: Locator): Promise<Array<number>> {
  return editor.evaluate((el: HTMLTextAreaElement) => [el.selectionStart, el.selectionEnd]);
}
// The picker takes the focus once its popup has shown: typing before that goes to the textarea
async function openPicker(root: Locator, name: "Insert function" | "Insert question or variable"): Promise<Locator> {
  await root.getByRole("button", { name }).click();
  const picker = getPicker(root);
  await expect(picker.getByRole("combobox", { name })).toBeFocused();
  return picker;
}
async function getVisibleIf(page: Page): Promise<string> {
  return page.evaluate(() => window["creator"].survey.getQuestionByName("q2").visibleIf);
}

test.describe(title, () => {
  test.describe("suggestions at the caret", () => {
    test("{ opens the variables, filtered by title; Enter inserts the name with the caret after }", async ({ page }) => {
      // the rows show titles: the filter matches them
      const editor = await openVisibleIf(page, { useElementTitles: true });
      const suggestions = getSuggestions(getEditorBox(page));
      await editor.click();
      await page.keyboard.type("{");
      await expect(suggestions).toBeVisible();
      await expect(editor).toHaveAttribute("aria-activedescendant", /_suggestions_0$/);
      // the list is next to the caret, over the buttons on the next row
      await expect.poll(async () => {
        const caretLine = (await getEditorBox(page).locator(".svc-expression-editor__popup-target").first().boundingBox())!;
        return Math.abs((await suggestions.boundingBox())!.y - caretLine.y - caretLine.height);
      }).toBeLessThan(10);
      await page.keyboard.type("fav");
      await expect(suggestions.getByRole("option")).toHaveCount(1);
      await expect(suggestions.getByRole("option")).toContainText("Favorite fruit");
      await page.keyboard.press("Enter");
      await expect(editor).toHaveValue("{q1}");
      await expect(suggestions).toBeHidden();
      expect(await getSelection(editor)).toEqual([4, 4]);
      await expect(editor).toBeFocused();
    });

    test("after {q1} = the question's choices are offered; a click inserts the quoted value", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const suggestions = getSuggestions(getEditorBox(page));
      await editor.click();
      await page.keyboard.type("{q1} = ");
      await expect(suggestions).toBeVisible();
      await expect(suggestions.getByRole("option")).toHaveText(["apple", "banana", "cherry"]);
      await suggestions.getByRole("option", { name: "banana" }).click();
      await expect(editor).toHaveValue("{q1} = 'banana'");
      await expect(editor).toBeFocused();
    });

    test("a function row shows its description; Show details adds the signature, parameters and result", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const suggestions = getSuggestions(getEditorBox(page));
      await editor.click();
      await page.keyboard.type("da");
      await expect(suggestions.getByRole("option", { name: "dateDiff" })).toBeVisible();
      await page.keyboard.press("ArrowDown");
      const focused = suggestions.locator(".sv-list__item--focused");
      await expect(focused).toHaveText("dateDiff");
      await expect(editor).toHaveAttribute("aria-activedescendant", await focused.getAttribute("id") as string);
      const details = suggestions.locator(".svc-expression-editor__suggestion-details");
      await expect(details.locator(".svc-expression-editor__function-description")).not.toBeEmpty();
      await expect(details.locator(".svc-expression-editor__function-signature")).toHaveCount(0);
      await expect(details.locator(".svc-expression-editor__function-parameters")).toHaveCount(0);

      await details.getByRole("button", { name: "Show details" }).click();
      await expect(details.locator(".svc-expression-editor__function-signature")).toContainText("dateDiff(");
      await expect(details.locator(".svc-expression-editor__function-parameter").first()).toBeVisible();
      await expect(details.locator(".svc-expression-editor__function-result")).toBeVisible();
      await expect(editor).toBeFocused();

      await details.getByRole("button", { name: "Hide details" }).click();
      await expect(details.locator(".svc-expression-editor__function-signature")).toHaveCount(0);
      await expect(details.locator(".svc-expression-editor__function-parameters")).toHaveCount(0);
      await expect(details.locator(".svc-expression-editor__function-result")).toHaveCount(0);
      await expect(editor).toBeFocused();
      await expect(editor).toHaveValue("da");
    });

    test("an unknown variable is underlined and fixed with Did you mean; the error goes away", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      await page.keyboard.type("{q9}");
      await page.keyboard.press("Tab");
      await expect(getErrors(page)).toContainText("Unknown variable");
      await expect(box.locator(".svc-expression-editor__problem")).toHaveText("{q9}");

      // the caret in the marked name shows the problem and its fixes
      await editor.click();
      await page.keyboard.press("End");
      await page.keyboard.press("ArrowLeft");
      const problem = box.locator(".svc-expression-editor__problem-popup");
      await expect(problem).toContainText("Unknown variable");
      await problem.getByRole("button", { name: "Did you mean q1?" }).click();
      await expect(editor).toHaveValue("{q1}");
      await expect(box.locator(".svc-expression-editor__problem")).toHaveCount(0);
      await expect(getErrors(page)).toHaveCount(0);
    });
  });

  test.describe("toolbar pickers", () => {
    test("Insert function on an incomplete expression: the search box takes the focus, with no validation", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      await page.keyboard.type("{q1} =");
      // the list of choices is over the buttons
      await expect(getSuggestions(box)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(getSuggestions(box)).toBeHidden();
      const picker = await openPicker(box, "Insert function");
      await expect(picker).toBeVisible();
      await expect(getErrors(page)).toHaveCount(0);

      // iif: its row is highlighted and the details show its description
      await page.keyboard.type("iif");
      const search = picker.getByRole("combobox", { name: "Insert function" });
      const highlighted = picker.locator(".sv-list__item[aria-selected='true']");
      await expect(highlighted).toHaveText("iif");
      await expect(search).toHaveAttribute("aria-activedescendant", await highlighted.getAttribute("id") as string);
      await expect(picker.locator(".svc-expression-editor__picker-details .svc-expression-editor__function-description")).not.toBeEmpty();

      await page.keyboard.press("Enter");
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} =iif()");
      await expect(editor).toBeFocused();
      expect(await getSelection(editor)).toEqual([10, 10]);
      await expect(box.locator(".svc-expression-editor__signature")).toBeVisible();
      // the text is validated when the textarea loses the focus, not before
      await expect(getErrors(page)).toHaveCount(0);
      expect(await getVisibleIf(page)).toBeFalsy();
      await editor.blur();
      expect(await getVisibleIf(page)).toBe("{q1} =iif()");
    });

    test("Apply inserts the highlighted function", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      const picker = await openPicker(box, "Insert function");
      await page.keyboard.type("iif");
      await picker.getByRole("button", { name: "Apply" }).click();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("iif()");
      await expect(editor).toBeFocused();
      expect(await getSelection(editor)).toEqual([4, 4]);
    });

    test("the function picker's search matches a word of a function's description", async ({ page }) => {
      const editor = await openVisibleIf(page);
      await editor.click();
      const picker = await openPicker(getEditorBox(page), "Insert function");
      // iif: "Chooses between two values based on a condition."
      await page.keyboard.type("chooses");
      await expect(picker.getByRole("option", { name: "iif" })).toBeVisible();
      await expect(picker.getByRole("option", { name: "dateDiff" })).toHaveCount(0);
    });

    test("Insert question or variable: search by title, a click highlights, Apply replaces the selected text", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      await page.keyboard.type("{q9} = 1");
      // select {q9}
      await page.keyboard.press("Home");
      for (let i = 0; i < 4; i++) await page.keyboard.press("Shift+ArrowRight");
      const picker = await openPicker(box, "Insert question or variable");
      await page.keyboard.type("favorite");
      const row = picker.getByRole("option", { name: "q1" });
      await expect(picker.getByRole("option")).toHaveCount(1);
      await row.click();
      await expect(row).toHaveAttribute("aria-selected", "true");
      await expect(picker.locator(".svc-expression-editor__picker-title")).toHaveText("Favorite fruit");
      await picker.getByRole("button", { name: "Apply" }).click();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 1");
      await expect(editor).toBeFocused();
      expect(await getSelection(editor)).toEqual([4, 4]);
    });

    test("a double click on a function inserts it", async ({ page }) => {
      const editor = await openVisibleIf(page);
      await editor.click();
      const picker = await openPicker(getEditorBox(page), "Insert function");
      await page.keyboard.type("date");
      // not the first row: that one is highlighted already
      await expect(picker.getByRole("option", { name: "dateDiff" })).toHaveAttribute("aria-selected", "false");
      await picker.getByRole("option", { name: "dateDiff" }).dblclick();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("dateDiff()");
      await expect(editor).toBeFocused();
      expect(await getSelection(editor)).toEqual([9, 9]);
      // the text is in progress, as after Apply
      await expect(getErrors(page)).toHaveCount(0);
      expect(await getVisibleIf(page)).toBeFalsy();
    });

    test("a double click on a question inserts it in place of the selected text", async ({ page }) => {
      const editor = await openVisibleIf(page, {}, {
        elements: [{ type: "text", name: "q0" }, ...json.elements]
      });
      await editor.click();
      await page.keyboard.type("{q9} = 1");
      await page.keyboard.press("Home");
      for (let i = 0; i < 4; i++) await page.keyboard.press("Shift+ArrowRight");
      const picker = await openPicker(getEditorBox(page), "Insert question or variable");
      const row = picker.getByRole("option", { name: "q1" });
      await expect(row).toHaveAttribute("aria-selected", "false");
      await row.dblclick();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 1");
      await expect(editor).toBeFocused();
      expect(await getSelection(editor)).toEqual([4, 4]);
    });

    test("a double click outside the rows inserts nothing", async ({ page }) => {
      const editor = await openVisibleIf(page);
      await editor.click();
      const picker = await openPicker(getEditorBox(page), "Insert question or variable");
      await picker.getByRole("option", { name: "q1" }).click();
      await picker.locator(".svc-expression-editor__picker-title").dblclick();
      // the room under the rows
      const list = picker.locator(".svc-expression-editor__picker-list");
      const height = await list.evaluate(el => el.clientHeight);
      await list.dblclick({ position: { x: 20, y: height - 10 } });
      await expect(picker).toBeVisible();
      await expect(editor).toHaveValue("");
    });

    test("a double click inserts its row when the details cover the row after the first click", async ({ page }) => {
      const editor = await openVisibleIf(page);
      // the first function has no description; the others have a long one
      await page.evaluate(() => {
        for (let i = 10; i < 30; i++) {
          window["Survey"].FunctionFactory.Instance.register({
            name: "edgeFunc" + i, func: () => 1, description: i === 10 ? undefined : "A long description. ".repeat(20)
          });
        }
      });
      try {
        await editor.click();
        const picker = await openPicker(getEditorBox(page), "Insert function");
        await page.keyboard.type("edgeFunc");
        await expect(picker.getByRole("option")).toHaveCount(20);
        const row = picker.getByRole("option", { name: "edgeFunc20" });
        // the row is the last one in view
        await row.evaluate((el: HTMLElement) => el.scrollIntoView({ block: "end" }));
        const box = (await row.boundingBox())!;
        const x = box.x + 40;
        const y = box.y + box.height / 2;
        await page.mouse.click(x, y);
        await expect(picker.locator(".svc-expression-editor__picker-details")).toBeVisible();
        expect(await page.evaluate(([x, y]) => !!document.elementFromPoint(x, y)?.closest("[role='option']"), [x, y])).toBe(false);
        await page.mouse.down({ clickCount: 2 });
        await page.mouse.up({ clickCount: 2 });
        await expect(picker).toHaveCount(0);
        await expect(editor).toHaveValue("edgeFunc20()");
      } finally {
        await page.evaluate(() => {
          for (let i = 10; i < 30; i++) window["Survey"].FunctionFactory.Instance.unregister("edgeFunc" + i);
        });
      }
    });

    test("Cancel and Esc close the picker with the text unchanged and the focus back in the textarea", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      await page.keyboard.type("{q1} = 1");

      let picker = await openPicker(box, "Insert question or variable");
      await picker.getByRole("button", { name: "Cancel" }).click();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 1");
      await expect(editor).toBeFocused();

      picker = await openPicker(box, "Insert function");
      await page.keyboard.type("iif");
      await page.keyboard.press("Escape");
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 1");
      await expect(editor).toBeFocused();
      await expect(getErrors(page)).toHaveCount(0);
    });

    test("a click outside closes the picker; leaving the editor then commits and validates the text", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      const clickOutside = async () => {
        const picker = await openPicker(box, "Insert function");
        // a click on the property's title lands on the picker's full-window overlay: the picker closes as on a click
        // outside, and survey-core gives the focus back to the input. Leaving the input then commits the text
        const titleBox = (await box.getByText("Make the question visible if").boundingBox())!;
        await page.mouse.click(titleBox.x + titleBox.width / 2, titleBox.y + titleBox.height / 2);
        await expect(picker).toHaveCount(0);
        await expect(editor).toBeFocused();
        await editor.blur();
      };
      await editor.click();
      await page.keyboard.type("{q1} = 'apple'");
      await clickOutside();
      await expect(editor).toHaveValue("{q1} = 'apple'");
      await expect(getErrors(page)).toHaveCount(0);
      expect(await getVisibleIf(page)).toBe("{q1} = 'apple'");

      // an invalid text shows its error, and the property keeps its last valid value, as before
      await editor.fill("{q9}");
      await clickOutside();
      await expect(editor).toHaveValue("{q9}");
      await expect(getErrors(page)).toContainText("Unknown variable");
      expect(await getVisibleIf(page)).toBe("{q1} = 'apple'");
    });

    test("Show details widens the function picker, Hide details narrows it; it stays at its button", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      const button = box.getByRole("button", { name: "Insert function" });
      const picker = await openPicker(box, "Insert function");
      await page.keyboard.type("iif");
      const getBox = async () => (await picker.boundingBox())!;
      const buttonBox = (await button.boundingBox())!;
      const collapsed = await getBox();
      // the popup opens beside its button: the same top, and its edge at the button. The new width shows once the
      // renderer has applied the class, and the popup is placed again in the frame that lays it out: a read in
      // between gets the new width at the old place, so wait for the placement, not for the width alone.
      const getPlacement = async () => {
        const rect = await getBox();
        return {
          width: rect.width,
          sameTop: Math.abs(rect.y - collapsed.y) < 0.5,
          edgeAtButton: Math.abs(rect.x + rect.width - buttonBox.x) < 0.5
        };
      };
      expect(await getPlacement()).toEqual({ width: collapsed.width, sameTop: true, edgeAtButton: true });
      await picker.getByRole("button", { name: "Show details" }).click();
      await expect.poll(async () => {
        const placement = await getPlacement();
        return { ...placement, width: placement.width > collapsed.width };
      }).toEqual({ width: true, sameTop: true, edgeAtButton: true });
      await picker.getByRole("button", { name: "Hide details" }).click();
      await expect.poll(getPlacement).toEqual({ width: collapsed.width, sameTop: true, edgeAtButton: true });
    });

    test("Tab from the search box: the details toggle, Cancel, Apply; never the list", async ({ page }) => {
      const editor = await openVisibleIf(page);
      const box = getEditorBox(page);
      await editor.click();
      let picker = await openPicker(box, "Insert function");
      await page.keyboard.type("iif");
      await page.keyboard.press("Tab");
      await expect(picker.getByRole("button", { name: "Show details" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(picker.getByRole("button", { name: "Cancel" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(picker.getByRole("button", { name: "Apply" })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(picker).toHaveCount(0);

      // no toggle in the variable picker
      picker = await openPicker(box, "Insert question or variable");
      await page.keyboard.press("Tab");
      await expect(picker.getByRole("button", { name: "Cancel" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(picker.getByRole("button", { name: "Apply" })).toBeFocused();
    });
  });

  test.describe("other", () => {
    test("auto-grow: the box grows while typing and on insert, and stops at the maximum", async ({ page }) => {
      // a name longer than a line: its insert wraps
      const longName = "the_total_price_of_all_items_in_the_cart_including_taxes_shipping_and_handling_fees";
      const editor = await openVisibleIf(page, {}, { elements: [{ type: "text", name: longName }, { type: "text", name: "q2" }] });
      const box = getEditorBox(page);
      const getHeight = async () => (await editor.boundingBox())!.height;
      const initial = await getHeight();
      await editor.click();
      // the box shows two rows: more lines grow it
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press("Shift+Enter");
      }
      await expect.poll(getHeight).toBeGreaterThan(initial);
      const typed = await getHeight();
      const picker = await openPicker(box, "Insert question or variable");
      await picker.getByRole("button", { name: "Apply" }).click();
      await expect(editor).toHaveValue(new RegExp("\\{" + longName + "\\}$"));
      await expect.poll(getHeight).toBeGreaterThan(typed);

      // settings.propertyGrid.expressionEditorMaxRows: 5 lines, then the textarea scrolls
      const maxHeight = await editor.evaluate((el: HTMLTextAreaElement) => {
        const style = getComputedStyle(el);
        return 5 * parseFloat(style.lineHeight) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
          parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      });
      await editor.press("End");
      for (let i = 0; i < 14; i++) {
        await page.keyboard.press("Shift+Enter");
        await page.keyboard.type("{q1} = 1");
      }
      await expect.poll(getHeight).toBeCloseTo(maxHeight, 0);
      await expect(editor).toHaveCSS("overflow-y", "auto");
      await page.keyboard.press("Shift+Enter");
      await page.keyboard.type("{q1} = 2");
      expect(await getHeight()).toBeCloseTo(maxHeight, 0);
    });

    test("read-only (logicAllowTextEditExpressions: false): no toolbar, no suggestions", async ({ page }) => {
      const editor = await openVisibleIf(page, { logicAllowTextEditExpressions: false });
      const box = getEditorBox(page);
      await expect(editor).toHaveAttribute("readonly", "");
      await expect(box.locator(".svc-expression-editor__toolbar")).toHaveCount(0);
      await editor.click();
      await page.keyboard.type("{");
      await page.keyboard.press("Control+Space");
      await expect(getSuggestions(box)).toBeHidden();
      await expect(editor).toHaveValue("");
    });

    test("the condition popup in text mode: a picker inserts; in a short window only the list scrolls", async ({ page }) => {
      await openVisibleIf(page);
      // the popup has no switch to its text mode of its own
      await page.evaluate(() => {
        window["creator"].onPropertyGridShowPopup.add((_, options) => {
          options.popupEditor.setIsFastEntry(true);
        });
      });
      await getEditorBox(page).getByRole("button", { name: "Edit" }).click();
      const popup = page.locator(".sv-popup.svc-property-editor.sv-popup--modal-popup");
      const editor = popup.locator("textarea.svc-expression-editor__input");
      await expect(editor).toBeVisible();
      await editor.click();
      await page.keyboard.type("{q1} = 'apple' or ");
      let picker = await openPicker(popup, "Insert question or variable");
      await picker.getByRole("button", { name: "Apply" }).click();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 'apple' or {q1}");
      await expect(editor).toBeFocused();

      await page.setViewportSize({ width: 1280, height: 420 });
      picker = await openPicker(popup, "Insert function");
      const pickerBody = picker.locator(".sv-popup__scrolling-content");
      const list = picker.locator(".svc-expression-editor__picker-list");
      const isScrollable = (el: HTMLElement) => el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflowY !== "visible" && getComputedStyle(el).overflowY !== "hidden";
      await expect.poll(() => list.evaluate(isScrollable)).toBe(true);
      // the picker's own popup has room for its content: only the list scrolls
      expect(await pickerBody.evaluate(isScrollable)).toBe(false);
      await list.evaluate((el: HTMLElement) => el.scrollTop = el.scrollHeight);
      expect(await list.evaluate((el: HTMLElement) => el.scrollTop)).toBeGreaterThan(0);
      await expect(picker.getByRole("combobox", { name: "Insert function" })).toBeInViewport({ ratio: 1 });
      await expect(picker.getByRole("button", { name: "Cancel" })).toBeInViewport({ ratio: 1 });
      await expect(picker.getByRole("button", { name: "Apply" })).toBeInViewport({ ratio: 1 });
    });

    test("the Logic tab in text mode: a picker inserts", async ({ page }) => {
      await page.goto(url);
      await setJSON(page, {
        elements: [
          { type: "radiogroup", name: "q1", choices: ["apple", "banana"] },
          { type: "text", name: "q2", visibleIf: "{q1} = 'apple'" }
        ]
      });
      await getTabbedMenuItemByText(page, creatorTabLogicName).click();
      await page.hover(".sl-table__row");
      await page.click(".sl-table__detail-button");
      await page.click(".sv-action--logic-fast-entry button");
      const box = page.locator(".sl-embedded-survey[data-name='conditions'] div[data-name='textEditor']");
      const editor = box.locator("textarea.svc-expression-editor__input");
      await expect(editor).toHaveValue("{q1} = 'apple'");
      await editor.click();
      await editor.press("End");
      await page.keyboard.type(" or ");
      const picker = await openPicker(box, "Insert question or variable");
      await picker.getByRole("button", { name: "Apply" }).click();
      await expect(picker).toHaveCount(0);
      await expect(editor).toHaveValue("{q1} = 'apple' or {q1}");
      await expect(editor).toBeFocused();
    });
  });

  test.describe("signature hint", () => {
    test("a signature wider than the field wraps between parameters, the current parameter is shown", async ({ page }) => {
      await page.setViewportSize({ width: 1600, height: 1000 });
      const editor = await openVisibleIf(page);
      await editor.click();
      await page.keyboard.type("sumInArray({q1}, 'x', ");
      const hint = getEditorBox(page).locator(".svc-expression-editor__signature");
      await expect(hint).toBeVisible();
      await expect(hint.locator(".svc-expression-editor__signature-current")).toHaveText(/^filter/);
      const layout = await hint.evaluate((el: HTMLElement) => {
        const style = getComputedStyle(el);
        const field = (el.parentElement as HTMLElement).offsetParent as HTMLElement;
        const r = el.getBoundingClientRect();
        const f = field.getBoundingClientRect();
        const c = (el.querySelector(".svc-expression-editor__signature-current") as HTMLElement).getBoundingClientRect();
        // the line each part starts on
        const tops: Array<number> = [];
        const lineStarts: Array<string> = [];
        Array.from(el.children).forEach(span => {
          const top = Math.round(span.getClientRects()[0].top);
          if (tops.indexOf(top) < 0) { tops.push(top); lineStarts.push(span.textContent as string); }
        });
        return {
          lines: Math.round((el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)) / parseFloat(style.lineHeight)),
          inField: r.left >= f.left - 1 && r.right <= f.right + 1,
          notClipped: el.scrollWidth <= el.clientWidth,
          currentInHint: c.left >= r.left && c.right <= r.right && c.top >= r.top && c.bottom <= r.bottom,
          brokenParts: Array.from(el.children).filter(span => span.textContent !== ", " && span.getClientRects().length > 1).length,
          lineStarts: lineStarts
        };
      });
      expect(layout.lines).toBeGreaterThan(1);
      expect(layout.inField).toBe(true);
      expect(layout.notClipped).toBe(true);
      expect(layout.currentInHint).toBe(true);
      // a line breaks only after a separator: no parameter is split, no line starts with a separator
      expect(layout.brokenParts).toBe(0);
      expect(layout.lineStarts.length).toBe(layout.lines);
      layout.lineStarts.forEach(text => expect(text).not.toBe(", "));
    });
  });
});
