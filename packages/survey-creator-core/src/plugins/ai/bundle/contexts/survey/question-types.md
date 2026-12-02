# Element JSON reference

Common properties of every question: `name` (required, unique), `title`, `description`, `isRequired`,
`visibleIf`, `enableIf`, `requiredIf`, `startWithNewLine` (false puts it next to the previous question),
`defaultValue`, `defaultValueExpression`, `validators`, `readOnly`.

| type | use | key properties |
| --- | --- | --- |
| `text` | single-line input | `inputType`: `text` `email` `number` `date` `datetime-local` `time` `tel` `url` `color` `range`; `placeholder`, `min`, `max`, `step`, `maxLength` |
| `comment` | multi-line text | `rows`, `placeholder`, `maxLength`, `autoGrow` |
| `radiogroup` | one choice | `choices`, `colCount`, `showOtherItem`, `showNoneItem`, `choicesOrder` |
| `checkbox` | several choices | as radiogroup, plus `showSelectAllItem`, `maxSelectedChoices`; the value is an array |
| `dropdown` / `tagbox` | one / several choices in a list | `choices`, `placeholder`, `showOtherItem` |
| `boolean` | yes / no | `labelTrue`, `labelFalse`, `valueTrue`, `valueFalse`, `renderAs: "checkbox"` |
| `rating` | scale | `rateType` (`labels` `stars` `smileys`), `rateMin`, `rateMax`, `rateStep`, `rateValues`, `minRateDescription`, `maxRateDescription` |
| `ranking` | order the choices | `choices` |
| `imagepicker` | pick images | `choices` with `imageLink`, `multiSelect` |
| `matrix` | single-choice grid | `rows`, `columns` (both `{value,text}` lists), `isAllRowRequired` |
| `matrixdropdown` | grid with typed cells | `rows`, `columns` (`{name, title, cellType, choices, totalType}`), `cellType`, `totalText` |
| `matrixdynamic` | table with add/remove rows | `columns` (as in `matrixdropdown`), `rowCount`, `minRowCount`, `maxRowCount`, `addRowText`, `totalText` |
| `multipletext` | several text boxes | `items` (`{name, title, inputType}`), `colCount` |
| `paneldynamic` | repeatable group | `templateElements` (element JSON), `panelCount`, `templateTitle` (`"Child #{panelIndex}"`), `minPanelCount`, `maxPanelCount` |
| `panel` | group of elements | `elements`, `title`, `state` (`expanded` `collapsed`) |
| `expression` | computed read-only value | `expression`, `displayStyle` (`decimal` `currency` `percent` `date`), `currency`, `maximumFractionDigits` |
| `html` | static text | `html` |
| `image` | picture | `imageLink`, `imageWidth`, `imageHeight` |
| `file` | upload | `allowMultiple`, `acceptedTypes`, `maxSize` |
| `signaturepad` | signature | `penColor`, `signatureWidth` |

- Choices: `["a", "b"]` or `[{"value": "a", "text": "Option A"}]`. Prefer the object form with short lowercase
  values when the text is long or not in English.
- Totals of a `matrixdropdown` or `matrixdynamic` column: `update_elements` on the column's address
  `{kind: "column", matrix, name}` with `totalType` (`sum`, `count`, `avg`, `min`, `max`); the total row appears below
  the table, the matrix's `totalText` labels it.
- Pages: `{"type": "page", "name": "contact", "title": "Contact details", "elements": [...]}`.
- Validators: `{"type": "numeric", "minValue": 0, "maxValue": 120}`, `{"type": "text", "minLength": 2}`,
  `{"type": "email"}`, `{"type": "regex", "regex": "^[0-9]{5}$", "text": "Enter 5 digits"}`,
  `{"type": "expression", "expression": "{end} > {start}", "text": "The end must be after the start"}`.
- Survey-level properties (address `{kind: "survey"}`): `title`, `description`, `completedHtml`,
  `completedHtmlOnCondition`, `showProgressBar`, `progressBarLocation`, `questionsOnPageMode`, `calculatedValues`,
  `triggers`.
