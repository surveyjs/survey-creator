# Kind: value (defaultValue, correctAnswer)

Value: an answer of the question, in the shape `kindInfo.valueShape` says: one choice value (radiogroup, dropdown),
a list of choice values (checkbox, tagbox, ranking), a number, true/false, `{row: column}` for a matrix,
`{row: {column: value}}` for a dropdown matrix, a list of `{name: value}` for dynamic panels and matrices.
`null` clears it.

Rules:
- Use choice `value`s from `kindInfo.choices`, never their texts.
- `correctAnswer` is what quiz scoring compares the respondent's answer with; for a checkbox list every value that
  must be selected.
- A default that depends on other answers is `defaultValueExpression`, a different property: `reply` with
  `kind: "info"`.
