
import { url, test, expect } from "./helper";

const title = "Expressions";
const config = {
  "elements": [
    {
      "type": "text",
      "name": "q1",
    },
  ]
};

test.describe(title, () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
    await page.evaluate((config) => {
      window["creator"].propertyGridNavigationMode = "buttons";
      window["creator"].expressionsValidateVariables = true;
      window["creator"].JSON = config;
    }, config);
  });

  test("Check syntax", async ({ page }) => {
    await page.locator(".svc-question__content.svc-question__content--text").click();
    await page.getByTitle("Conditions").click();
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    await page.keyboard.type("{");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
    await page.keyboard.press("Tab");
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.keyboard.type("q1");
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.keyboard.type("}");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
  });

  test("Check unknown function", async ({ page }) => {
    await page.locator(".svc-question__content.svc-question__content--text").click();
    await page.getByTitle("Conditions").click();
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    await page.keyboard.type("ages()");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
    await page.keyboard.press("Tab");
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Backspace");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
  });

  test("Check unknown variable", async ({ page }) => {
    await page.locator(".svc-question__content.svc-question__content--text").click();
    await page.getByTitle("Conditions").click();
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    await page.keyboard.type("{q2}");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
    await page.keyboard.press("Tab");
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.getByRole("textbox", { name: "Make the question visible if" }).click();
    expect(await page.locator(".sd-element__erbox").count()).toBe(1);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Backspace");
    await page.keyboard.type("1");
    expect(await page.locator(".sd-element__erbox").count()).toBe(0);
  });
});

test.describe("Expression question banner", () => {
  const json = {
    "elements": [
      { "type": "text", "name": "price" },
      { "type": "text", "name": "quantity" },
      { "type": "expression", "name": "total", "expression": "{price} * {quantity}" }
    ]
  };

  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}`);
    await page.evaluate((json) => {
      window["creator"].JSON = json;
    }, json);
  });

  test("The banner shows the expression with no action under it", async ({ page }) => {
    const banner = page.locator(".svc-question__content--expression .svc-carry-forward-panel");
    await expect(banner).toContainText("{price} * {quantity}");
    await expect(banner.locator(".svc-carry-forward-panel__link")).toHaveCount(0);
  });

  test("The banner follows the expression edited in the property grid", async ({ page }) => {
    const banner = page.locator(".svc-question__content--expression .svc-carry-forward-panel");
    await page.evaluate(() => {
      const creator = window["creator"];
      creator.selectElement(creator.survey.getQuestionByName("total"), "expression", true);
    });
    const editor = page.locator(".spg-question[data-name='expression']").getByRole("textbox", { name: "Expression", exact: true });
    await expect(editor).toBeFocused();
    await editor.fill("{price} + 1");
    await editor.press("Tab");
    await expect(banner).toContainText("{price} + 1");
    await editor.fill("");
    await editor.press("Tab");
    await expect(banner).toContainText("No expression set");
  });

  test("Nothing to click in the banner of a read-only creator", async ({ page }) => {
    await page.evaluate(() => { window["creator"].readOnly = true; });
    const banner = page.locator(".svc-question__content--expression .svc-carry-forward-panel");
    await expect(banner).toContainText("{price} * {quantity}");
    await expect(banner.getByRole("button")).toHaveCount(0);
  });

  test("The banner is hidden in a narrow container, as the other banners are", async ({ page }) => {
    const wrapper = page.locator(".svc-question__content--expression .svc-carry-forward-panel-wrapper");
    const banner = wrapper.locator(".svc-carry-forward-panel");
    await expect(banner).toBeVisible();
    // The wrapper is the size container of the banner
    await wrapper.evaluate((el: HTMLElement) => { el.style.width = "150px"; });
    await expect(banner).toBeHidden();
  });

  test("A narrow banner editor hides the function button, then the variable button; the field keeps the same room", async ({ page }) => {
    const wrapper = page.locator(".svc-question__content--expression .svc-carry-forward-panel-wrapper");
    const content = page.locator(".svc-question__content--expression");
    const field = content.locator(".svc-expression-banner__field");
    // the renderers with no in-place editor show the expression as text
    if (await field.count() === 0) return;
    const check = async (width: string, buttons: Array<string>) => {
      await wrapper.evaluate((el: HTMLElement, width: string) => { el.style.width = width; }, width);
      const text = field.locator(".svc-expression-banner__text");
      await expect(text).toHaveCSS("--ctr-expression-editor-toolbar-button-count", String(buttons.length));
      const fieldPadding = await text.evaluate((el: HTMLElement) => getComputedStyle(el).paddingRight);
      await field.click();
      const textarea = content.locator("textarea.svc-expression-editor__input");
      await expect(textarea).toBeFocused();
      for (const name of ["Insert question or variable", "Insert function"]) {
        const button = content.getByRole("button", { name: name });
        if (buttons.indexOf(name) > -1) await expect(button).toBeVisible(); else await expect(button).toBeHidden();
      }
      // the text stays in place when the editor takes the field's place
      expect(await textarea.evaluate((el: HTMLElement) => getComputedStyle(el).paddingRight)).toBe(fieldPadding);
      await textarea.press("Escape");
      await expect(field).toBeFocused();
    };
    await check("", ["Insert question or variable", "Insert function"]);
    await check("270px", ["Insert question or variable"]);
    await check("220px", []);
  });

  test("A long question name in the expression wraps inside the banner", async ({ page }) => {
    // A name has no line break opportunities: the browser cannot wrap it without help
    const name = "total_price_including_taxes_and_shipping_for_all_items_in_the_cart";
    await page.evaluate((name) => {
      window["creator"].survey.getQuestionByName("total").expression = "{" + name + "} * 2";
    }, name);
    const wrapper = page.locator(".svc-question__content--expression .svc-carry-forward-panel-wrapper");
    const banner = wrapper.locator(".svc-carry-forward-panel");
    await expect(banner).toContainText(name);
    await wrapper.evaluate((el: HTMLElement) => { el.style.width = "520px"; });
    const widths = await banner.evaluate((el: HTMLElement) => {
      const style = getComputedStyle(el);
      // the editable field's text (React), or the banner's text
      const text = (el.querySelector(".svc-expression-banner__text") || el.querySelector("span")) as HTMLElement;
      return {
        text: text.getBoundingClientRect().width,
        textScroll: text.scrollWidth,
        textClient: text.clientWidth,
        content: el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      };
    });
    // The text stays within the banner's padding and wraps instead of overflowing
    expect(widths.text).toBeLessThanOrEqual(widths.content);
    expect(widths.textScroll).toBeLessThanOrEqual(widths.textClient);
  });

  test("The variable picker of the banner editor is drawn over the next question", async ({ page }) => {
    // room for the popup to open down, over the next question
    await page.setViewportSize({ width: 1280, height: 1100 });
    await page.evaluate(() => {
      window["creator"].JSON = {
        elements: [
          { type: "expression", name: "total", expression: "{age} * 2" },
          { type: "text", name: "age", title: "Your age" }
        ]
      };
    });
    const field = page.locator(".svc-question__content--expression .svc-expression-banner__field");
    // the renderers with no in-place editor show the expression as text
    if (await field.count() === 0) return;
    await field.click();
    await page.locator(".svc-question__content--expression").getByRole("button", { name: "Insert question or variable" }).click();
    const popupContent = page.locator(".sv-popup__container").filter({ visible: true });
    await expect(popupContent).toBeVisible();
    const title = page.locator(".svc-question__content--text .sd-question__title");
    const popupBox = (await popupContent.boundingBox())!;
    const titleBox = (await title.boundingBox())!;
    // the popup covers the title
    const x = Math.max(popupBox.x, titleBox.x) + 4;
    const y = titleBox.y + titleBox.height / 2;
    expect(x).toBeLessThan(popupBox.x + popupBox.width);
    expect(y).toBeGreaterThan(popupBox.y);
    expect(y).toBeLessThan(popupBox.y + popupBox.height);
    const isPopupOnTop = await page.evaluate(({ x, y }) => {
      const el = document.elementFromPoint(x, y);
      return !!el && !!el.closest(".sv-popup__container");
    }, { x, y });
    expect(isPopupOnTop).toBe(true);
  });

  test("A long expression makes the banner field taller, as the editor that opens in its place", async ({ page }) => {
    const field = page.locator(".svc-question__content--expression .svc-expression-banner__field");
    // the renderers with no in-place editor show the expression as text
    if (await field.count() === 0) return;
    const shortHeight = (await field.boundingBox())!.height;
    await page.evaluate(() => {
      window["creator"].survey.getQuestionByName("total").expression = "iif({price} > 100,\n  {price} * {quantity} * 0.9,\n  {price} * {quantity}\n)";
    });
    await expect(field).toContainText("{price} * {quantity} * 0.9");
    const longHeight = (await field.boundingBox())!.height;
    expect(longHeight).toBeGreaterThan(shortHeight * 2);
    await field.click();
    await expect(page.locator(".svc-question__content--expression textarea.svc-expression-editor__input")).toBeFocused();
    // the editor's box has the field's classes
    const editorHeight = (await page.locator(".svc-question__content--expression .svc-expression-editor").boundingBox())!.height;
    // the text stays in place: the editor takes the field's height
    expect(Math.abs(editorHeight - longHeight)).toBeLessThanOrEqual(2);
  });
});
