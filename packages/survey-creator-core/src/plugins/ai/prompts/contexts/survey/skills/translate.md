# Skill: translate

- `update_elements` with `locale` (for example `"de"`) sets the texts for that language only; the default language
  stays as it is. Without `locale` you change the default texts, so a translation always passes `locale`.
- The language does not have to be in `context.locales.used`: writing its texts adds it.
- Translate texts only: every choice `value` and every element `name` stays as it is, and no element is added or
  removed. The questions of a dynamic panel's template are addressed as
  `{kind: "templateElement", container: "<panel name>", name}`.
- With a locale, send only text properties: `title`, `description`, `placeholder`, `html`, `labelTrue`,
  `labelFalse`, `minRateDescription`, `maxRateDescription`, `completedHtml`, `templateTitle`, page and panel `title`.
- Choice, row and column texts with a locale: `"choices": [{"value": "us", "text": "Vereinigte Staaten"}]`. Only the
  texts of the items with these values change; values, order and the other items stay.
- Read the texts first: `get_element` of each page (`{kind: "page", name}`); a page too large for one read omits its
  `elements`, then read them one by one. `get_outline` has no choice, row or column texts: never translate from it
  alone. Translate everything that respondents see: the survey title and description, page titles, panel titles,
  question titles and descriptions, choice texts, matrix rows and columns, `completedHtml`. One call can change up to
  40 elements; use several calls for bigger surveys.
- Keep placeholders such as `{age}` or `{panelIndex}` and HTML tags unchanged inside translated texts.
- The survey's default language is `context.locales.survey` (empty means English).
