# Kind: validators

Value: a list of validator JSON objects `[{ "type": "regexvalidator", "regex": "^[0-9]{4} ?[A-Z]{2}$", "text": "..." }]`.
Types are in `kindInfo.validatorTypes`: `numericvalidator` (`minValue`, `maxValue`), `textvalidator` (`minLength`,
`maxLength`, `allowDigits`), `answercountvalidator` (`minCount`, `maxCount`), `regexvalidator` (`regex`,
`caseInsensitive`), `emailvalidator`, `expressionvalidator` (`expression`, true = valid; `{questionName}` refers to
answers). Every validator may have `text`: the error message respondents see, in the editing locale.

Rules:
- Always send `tests` with 2-4 `valid` and 2-4 `invalid` answers that show the rule. The client runs them through the
  new validators on a copy of the question; failed tests come back as findings. Fix the rule, not the tests, unless
  a test was wrong.
- `regex` is a JavaScript regular expression without slashes; anchor it with `^...$` when the whole answer must
  match. JSON-escape backslashes.
- Keep validators the author did not mention. Write a clear `text` for each new validator.
- A rule that depends on another question is an `expressionvalidator`.
