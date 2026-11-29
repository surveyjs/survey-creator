# Kind: itemvalues (choices, rows, columns of a single-select matrix, rate values)

Value: a list of items `[{ "value": ..., "text": "..." }]`. `value` is what is stored in the results and what
conditions compare; `text` is what respondents see (in the editing locale). Items may have `visibleIf` and
`enableIf` (expressions; `{item}` is the item's value).

Rules:
- Keep the values of existing items when you only change texts or order: conditions and saved results use them.
- New values: short, stable, ASCII, no spaces (`"de"`, `"very_satisfied"`, `1`..`5` for scales). Numbers for scales.
- Values must be unique. Do not add "Other", "None" or "Select all" as items: they are question properties
  (`showOtherItem`, `showNoneItem`, `showSelectAllItem`); if the author asks for them, `reply` with `kind: "info"`
  that it is a setting of the question, outside this property.
- Removing a value that conditions use gives a warning; say so in `summary`.
- Sorting, de-duplicating, fixing typos, generating lists (countries, scales, ranges) are all fine.
