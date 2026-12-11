# Kind: mask (input mask of a text question)

Value: `{ "maskType": "pattern", "maskSettings": { "pattern": "+1(999)-999-99-99" } }`. `maskType` is one of
`kindInfo.maskTypes`; `"none"` removes the mask. Settings by type are in `kindInfo.settings`:
- `pattern`: `pattern` - `9` a digit, `a` a letter, `#` a digit or a letter; other characters are fixed.
- `numeric`: `decimalSeparator`, `thousandsSeparator`, `precision`, `allowNegativeValues`, `min`, `max`.
- `datetime`: `pattern` with `mm`, `dd`, `yyyy`, `HH`, `MM`, `ss`; `min`, `max`.
- `currency`: numeric settings plus `prefix`, `suffix`.
- every type: `saveMaskedValue` (store the formatted text instead of the raw value).

Rules:
- Always send `tests` with 2-3 `valid` inputs (what a respondent types; without the fixed characters is fine) and
  1-2 `invalid` ones (too short, wrong characters). The client shows how the mask formats each one.
- A mask formats input; it does not replace validation of meaning (a valid date range, a real postcode). Mention it
  in `summary` when the author expects that.
