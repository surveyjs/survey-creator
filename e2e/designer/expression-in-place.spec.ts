import { Locator, Page } from "@playwright/test";
import { url, test, expect, setJSON, doDragDrop, getQuestionNameByIndex, getQuestionsLength } from "../helper";

const title = "Designer: edit an Expression question's expression in place";

const json = {
  elements: [
    { type: "text", name: "price" },
    { type: "text", name: "quantity" },
    { type: "expression", name: "total", expression: "{price} * {quantity}" }
  ]
};
const startText = "{price} * {quantity}";

function getContent(page: Page): Locator {
  return page.locator("[data-sv-drop-target-survey-element='total'] .svc-question__content");
}
function getField(page: Page): Locator {
  return getContent(page).locator(".svc-expression-banner__field");
}
function getTextarea(page: Page): Locator {
  return getContent(page).locator("textarea.svc-expression-editor__input");
}
function getPicker(page: Page): Locator {
  return getContent(page).locator(".sv-popup.svc-expression-editor__picker-popup .sv-popup__container").filter({ visible: true });
}
function getSuggestions(page: Page): Locator {
  return getContent(page).locator(".sv-popup.svc-expression-editor__suggestions .sv-popup__container");
}
function getExpression(page: Page): Promise<string> {
  return page.evaluate(() => window["creator"].survey.getQuestionByName("total").expression);
}
function getSelection(textarea: Locator): Promise<Array<number>> {
  return textarea.evaluate((el: HTMLTextAreaElement) => [el.selectionStart, el.selectionEnd]);
}
function getSelectedText(textarea: Locator): Promise<string> {
  return textarea.evaluate((el: HTMLTextAreaElement) => el.value.substring(el.selectionStart, el.selectionEnd));
}
async function startEditing(page: Page): Promise<Locator> {
  await getField(page).click();
  const textarea = getTextarea(page);
  await expect(textarea).toBeFocused();
  return textarea;
}

test.describe(title, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    await page.evaluate(() => { window["creator"].expressionsValidateVariables = true; });
    await setJSON(page, json);
  });

  test("in place: a click on the banner selects the question and opens the editor with the caret at the end", async ({ page }) => {
    await expect(getField(page)).toHaveText(startText);
    const textarea = await startEditing(page);
    await expect(getField(page)).toHaveCount(0);
    await expect(textarea).toHaveValue(startText);
    expect(await getSelection(textarea)).toEqual([startText.length, startText.length]);
    expect(await page.evaluate(() => window["creator"].selectedElement?.name)).toBe("total");
    await expect(getContent(page)).toHaveClass(/svc-question__content--selected/);
  });

  test("in place: a variable inserted from the picker, Ctrl+Enter commits, Ctrl+Z restores the old expression", async ({ page }) => {
    await startEditing(page);
    await page.keyboard.type(" + ");
    await getContent(page).getByRole("button", { name: "Insert question or variable" }).click();
    const picker = getPicker(page);
    await expect(picker.getByRole("combobox", { name: "Insert question or variable" })).toBeFocused();
    await page.keyboard.type("price");
    await picker.getByRole("option", { name: "price" }).click();
    await picker.getByRole("button", { name: "Apply" }).click();
    await expect(picker).toHaveCount(0);
    const textarea = getTextarea(page);
    await expect(textarea).toBeFocused();
    await expect(textarea).toHaveValue(startText + " + {price}");

    await page.keyboard.press("Control+Enter");
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(getField(page)).toBeFocused();
    await expect(getField(page)).toHaveText(startText + " + {price}");
    expect(await getExpression(page)).toBe(startText + " + {price}");

    // the focus is on the field: the designer's undo
    await page.keyboard.press("Control+z");
    await expect(getField(page)).toHaveText(startText);
    expect(await getExpression(page)).toBe(startText);
  });

  test("in place: a double click in the picker inserts a variable and doesn't collapse the question", async ({ page }) => {
    await page.evaluate(() => { window["creator"].expandCollapseButtonVisibility = "onhover"; });
    await startEditing(page);
    await page.keyboard.type(" + ");
    await getContent(page).getByRole("button", { name: "Insert question or variable" }).click();
    const picker = getPicker(page);
    await expect(picker.getByRole("combobox", { name: "Insert question or variable" })).toBeFocused();
    // the room under the rows: nothing to insert, and the question stays as it is
    const list = picker.locator(".svc-expression-editor__picker-list");
    const height = await list.evaluate(el => el.clientHeight);
    await list.dblclick({ position: { x: 20, y: height - 10 } });
    await expect(picker).toBeVisible();
    await picker.getByRole("option", { name: "quantity" }).dblclick();
    await expect(picker).toHaveCount(0);
    await expect(getTextarea(page)).toBeFocused();
    await expect(getTextarea(page)).toHaveValue(startText + " + {quantity}");
    await page.keyboard.press("Control+Enter");
    await expect(getField(page)).toHaveText(startText + " + {quantity}");
    expect(await getExpression(page)).toBe(startText + " + {quantity}");
  });

  test("in place: Esc cancels, the text is back and Ctrl+Z has nothing new to undo", async ({ page }) => {
    // a designer change before the edit: the one undo step there is
    await page.evaluate(() => { window["creator"].survey.getQuestionByName("price").title = "Price"; });
    await startEditing(page);
    await page.keyboard.type(" + 1");
    await page.keyboard.press("Escape");
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(getField(page)).toBeFocused();
    await expect(getField(page)).toHaveText(startText);
    expect(await getExpression(page)).toBe(startText);

    await page.keyboard.press("Control+z");
    // the undo takes back the designer change, not the cancelled edit
    await expect.poll(() => page.evaluate(() => window["creator"].survey.getQuestionByName("price").title)).toBe("price");
    await expect(getField(page)).toHaveText(startText);
    expect(await getExpression(page)).toBe(startText);
    expect(await page.evaluate(() => window["creator"].undoRedoManager.canUndo())).toBe(false);
  });

  test("in place: leaving the editor commits the text", async ({ page }) => {
    await startEditing(page);
    await page.keyboard.type(" + 1");
    await page.locator("[data-sv-drop-target-survey-element='price'] .svc-question__content").click();
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(getField(page)).toHaveText(startText + " + 1");
    expect(await getExpression(page)).toBe(startText + " + 1");
  });

  test("in place: an invalid text is kept with the warning style, the property keeps its value", async ({ page }) => {
    await expect(getField(page)).not.toHaveClass(/sd-formbox--error/);
    await startEditing(page);
    await page.keyboard.type(" +");
    await page.keyboard.press("Control+Enter");
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(getField(page)).toHaveText(startText + " +");
    await expect(getField(page)).toHaveClass(/sd-formbox--error/);
    expect(await getExpression(page)).toBe(startText);

    // the next edit starts from the kept text
    const textarea = await startEditing(page);
    await expect(textarea).toHaveValue(startText + " +");
  });

  test("in place: the banner has no link to the property grid", async ({ page }) => {
    const banner = getContent(page).locator(".svc-carry-forward-panel");
    await expect(banner).toContainText(startText);
    await expect(banner.locator(".svc-carry-forward-panel__link")).toHaveCount(0);
    await expect(banner.getByRole("button")).toHaveCount(1);
    // the name contains the text the field shows
    await expect(banner.getByRole("button")).toHaveAccessibleName("Edit expression: " + startText);
  });

  test("in place: a read-only creator shows the expression as text, a click opens no editor", async ({ page }) => {
    await page.evaluate(() => { window["creator"].readOnly = true; });
    const field = getField(page);
    await expect(field).toHaveText(startText);
    await expect(getContent(page).locator(".svc-carry-forward-panel").getByRole("button")).toHaveCount(0);
    await field.click();
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(field).toHaveText(startText);
  });

  test("in place: spaces and a line break typed with no list open reach the text", async ({ page }) => {
    const textarea = await startEditing(page);
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.type("1 + 2");
    await expect(getSuggestions(page)).toBeHidden();
    await page.keyboard.press("Enter");
    await page.keyboard.type("+ 3");
    await expect(textarea).toHaveValue("1 + 2\n+ 3");
    await page.keyboard.press("Control+Enter");
    await expect(getField(page)).toHaveText("1 + 2\n+ 3");
    expect(await getExpression(page)).toBe("1 + 2\n+ 3");
  });

  test("in place: a pointer drag in the textarea selects text and doesn't move the question", async ({ page }) => {
    const textarea = await startEditing(page);
    const box = (await textarea.boundingBox())!;
    const y = box.y + box.height / 2;
    // The drag starts in the middle of the text. Above the textarea the selection's end goes to the text's start
    // (Chrome on Linux) or to the pointer's x on the first line (Chrome on Windows): from the middle, text is selected
    // either way. The mirror draws the text where the textarea has it.
    const text = await getContent(page).locator(".svc-expression-editor__mirror").evaluate((mirror: HTMLElement) => {
      const range = document.createRange();
      range.selectNodeContents(mirror);
      const rect = range.getBoundingClientRect();
      return { left: rect.left, right: rect.right };
    });
    const middle = (text.left + text.right) / 2;
    await page.mouse.move(middle, y);
    await page.mouse.down();
    await page.mouse.move(middle + 20, y, { steps: 10 });
    await page.mouse.move(text.right, y, { steps: 10 });
    // on to the first question: a question drag would drop there
    const priceBox = (await page.locator("[data-sv-drop-target-survey-element='price']").boundingBox())!;
    await page.mouse.move(priceBox.x + priceBox.width / 2, priceBox.y + 10, { steps: 10 });
    // a question drag shows its shortcut until the drop
    await expect(page.locator(".svc-dragged-element-shortcut")).toHaveCount(0);
    await page.mouse.up();
    const [start, end] = await getSelection(textarea);
    expect(end).toBeGreaterThan(start);
    await expect(textarea).toBeFocused();
    expect(await getQuestionNameByIndex(page, 2)).toBe("total");
  });

  test("in place: dragging the question by its header while editing commits the text and moves it", async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1440 });
    await startEditing(page);
    await page.keyboard.type(" + 1");
    const total = page.locator("[data-sv-drop-target-survey-element='total']");
    const firstRow = page.locator(".svc-row").filter({ visible: true }).first();
    await doDragDrop({ page, element: total.locator(".svc-question__drag-element"), target: firstRow,
      options: { elementPosition: { x: 5, y: 5 }, targetPosition: { y: 25 } }
    });
    expect(await getQuestionNameByIndex(page, 0)).toBe("total");
    await expect(getTextarea(page)).toHaveCount(0);
    await expect(getField(page)).toHaveText(startText + " + 1");
    expect(await getExpression(page)).toBe(startText + " + 1");
  });

  test("in place: a double-click selects a word in the textarea and doesn't collapse the question", async ({ page }) => {
    const textarea = await startEditing(page);
    const box = (await textarea.boundingBox())!;
    // "{price}": the word starts a few characters in
    await page.mouse.dblclick(box.x + 30, box.y + box.height / 2);
    expect(await getSelectedText(textarea)).toMatch(/^[a-z]+$/);
    await expect(textarea).toBeFocused();
    await expect(getContent(page)).not.toHaveClass(/svc-question__content--collapsed/);
    await expect(textarea).toBeVisible();
  });

  test("in place: Delete and Ctrl+Z in the editor don't delete the question or undo a designer change", async ({ page }) => {
    await page.evaluate(() => { window["creator"].survey.getQuestionByName("price").title = "Price"; });
    const textarea = await startEditing(page);
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.press("Delete");
    await expect(textarea).toHaveValue("");
    await page.keyboard.press("Control+z");
    await expect(textarea).toBeFocused();
    expect(await getQuestionsLength(page)).toBe(3);
    expect(await page.evaluate(() => window["creator"].survey.getQuestionByName("price").title)).toBe("Price");
    expect(await getExpression(page)).toBe(startText);
  });

  test("in place: Tab to the idle field, Enter opens the editor with the focus in the textarea", async ({ page }) => {
    const field = getField(page);
    // The tab stop before the field, in the document's order: the page has no positive tabindex, so it is the tab
    // order. Focused directly, so the test doesn't depend on what each framework renders before the field.
    await field.evaluate((el: HTMLElement) => {
      const root = el.getRootNode() as Document;
      const selector = "a[href], button, input, select, textarea, [tabindex], [contenteditable='true']";
      const stops = Array.from(root.querySelectorAll<HTMLElement>(selector))
        .filter(stop => stop.tabIndex >= 0 && !(stop as any).disabled && stop.getClientRects().length > 0);
      stops[stops.indexOf(el) - 1].focus();
    });
    await expect(field).not.toBeFocused();
    await page.keyboard.press("Tab");
    await expect(field).toBeFocused();
    await page.keyboard.press("Enter");
    const textarea = getTextarea(page);
    await expect(textarea).toBeFocused();
    await expect(textarea).toHaveValue(startText);
    expect(await getSelection(textarea)).toEqual([startText.length, startText.length]);
  });

  test("in place: the signature hint shows in the editor a click has opened", async ({ page }) => {
    // the React test page renders in StrictMode: the editor is mounted twice over the focused textarea
    await startEditing(page);
    await page.keyboard.type(" + iif(1, ");
    const hint = getContent(page).locator(".svc-expression-editor__signature");
    await expect(hint).toBeVisible();
    await expect(hint.locator(".svc-expression-editor__signature-current")).toHaveText(/^valueIfTrue/);
    await expect(getTextarea(page)).toHaveAttribute("aria-describedby", await hint.getAttribute("id") as string);
  });

  test("in place: the pointer crossing the suggestions keeps a function's details: Show details can be clicked", async ({ page }) => {
    await startEditing(page);
    await page.keyboard.type(" + iif");
    const suggestions = getSuggestions(page);
    await expect(suggestions).toBeVisible();
    const toggle = suggestions.getByRole("button", { name: "Show details" });
    await expect(toggle).toBeVisible();
    // the pointer on its way to the details crosses the row
    await suggestions.getByRole("option", { name: "iif" }).hover();
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(suggestions.getByRole("button", { name: "Hide details" })).toBeVisible();
    await expect(getTextarea(page)).toHaveValue(startText + " + iif");
  });

  test("in place: the buttons share the last row, get a row of their own when the text reaches them, and stay under a scrolling text", async ({ page }) => {
    const textarea = await startEditing(page);
    const box = getContent(page).locator(".svc-expression-editor");
    const getLayout = () => box.evaluate((root: HTMLElement) => {
      const input = root.querySelector("textarea") as HTMLTextAreaElement;
      const style = getComputedStyle(input);
      const lineHeight = parseFloat(style.lineHeight);
      const buttons = (root.querySelector(".svc-expression-editor__toolbar") as HTMLElement).getBoundingClientRect();
      const icons = Array.from(root.querySelectorAll(".svc-expression-editor__toolbar .sv-svg-icon")).map(el => el.getBoundingClientRect());
      const inputRect = input.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(root.querySelector(".svc-expression-editor__mirror") as HTMLElement);
      const isScrolling = input.scrollHeight > input.clientHeight + 1;
      const isOver = (r: DOMRect) => icons.some(i => r.left < i.right && r.right > i.left && r.top < i.bottom - 1 && r.bottom > i.top + 1);
      return {
        rows: Math.round((input.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)) / lineHeight),
        height: Math.round(root.getBoundingClientRect().height),
        isScrolling: isScrolling,
        // the scrolled out text is under nothing: the buttons are compared with the whole input
        isTextUnderButtons: isScrolling ? buttons.top < inputRect.bottom - 1 && isOver(inputRect) : Array.from(range.getClientRects()).some(isOver),
        isToolbarInBox: buttons.bottom <= root.getBoundingClientRect().bottom + 1
      };
    });
    const start = await getLayout();
    expect(start).toEqual({ rows: 1, height: start.height, isScrolling: false, isTextUnderButtons: false, isToolbarInBox: true });
    // the text grows: it is never under the buttons, and the box never gets lower
    let height = start.height;
    let ownRowHeight = 0;
    let layout = start;
    for (let i = 0; i < 60 && layout.rows < 3; i++) {
      const prevRows = layout.rows;
      await page.keyboard.type(" + 1000");
      await expect.poll(async () => (layout = await getLayout()).isTextUnderButtons).toBe(false);
      expect(layout.height).toBeGreaterThanOrEqual(height);
      if (layout.rows === 1 && layout.height > start.height) ownRowHeight = layout.height;
      // the text that wraps takes the buttons' row
      if (prevRows === 1 && layout.rows === 2 && height === ownRowHeight) expect(layout.height).toBe(ownRowHeight);
      height = layout.height;
    }
    expect(layout.rows).toBe(3);
    expect(ownRowHeight).toBeGreaterThan(start.height);

    // 5 rows, then a scrollbar
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.type("1");
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Enter");
      await page.keyboard.type("+ 1");
    }
    await expect.poll(getLayout).toMatchObject({ rows: 5, isScrolling: false, isTextUnderButtons: false });
    await page.keyboard.press("Enter");
    await page.keyboard.type("+ 1");
    await expect.poll(getLayout).toMatchObject({ rows: 5, isScrolling: true, isTextUnderButtons: false, isToolbarInBox: true });
    await expect(textarea).toHaveCSS("overflow-y", "auto");
    // back to one short row
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.type("1");
    await expect.poll(getLayout).toEqual(start);
  });

  test("in place: the suggestions are drawn over the designer's scrollbar", async ({ page }) => {
    await startEditing(page);
    // the caret far enough to the right for the list, opened at the caret, to reach the designer's right edge
    await page.keyboard.type(" + 100000000000 + {");
    const suggestions = getSuggestions(page);
    await expect(suggestions).toBeVisible();
    // the designer's overlay scrollbar shows while the pointer is over the designer
    await getTextarea(page).hover();
    const scrollbar = page.locator(".svc-tab-designer .sv-scroll__scrollbar").first();
    await expect(scrollbar).toBeVisible();
    const popupBox = await suggestions.boundingBox();
    const scrollbarBox = await scrollbar.boundingBox();
    // a point of the scrollbar the popup covers
    const x = scrollbarBox.x + scrollbarBox.width / 2;
    const y = Math.max(popupBox.y, scrollbarBox.y) + 10;
    expect(x).toBeGreaterThan(popupBox.x);
    expect(x).toBeLessThan(popupBox.x + popupBox.width);
    const isPopupOnTop = await suggestions.evaluate((el: HTMLElement, point: { x: number, y: number }) => {
      const top = (el.getRootNode() as Document).elementFromPoint(point.x, point.y);
      return !!top && el.contains(top);
    }, { x, y });
    expect(isPopupOnTop).toBe(true);
  });
});
