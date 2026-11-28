# Logic in survey JSON

- Show / enable / require: `"visibleIf": "{employment} = 'student'"`, `"enableIf": "{agree} = true"`,
  `"requiredIf": "{country} anyof ['de', 'fr']"`. The same properties exist on panels and pages.
- Several choices: `{pets} contains 'dog'` (a checkbox value is an array), `{pets} anyof ['dog', 'cat']`,
  `{pets} notcontains 'none'`. Empty checks: `{q} empty`, `{q} notempty`.
- Calculated values (survey level):
  `"calculatedValues": [{"name": "total", "expression": "{a} + {b}", "includeIntoResult": true}]`; use them as `{total}`.
- Expression question:
  `{"type": "expression", "name": "bmi", "title": "BMI", "expression": "round({weight} / ({height} * {height}), 1)", "displayStyle": "decimal"}`.
- Default from other answers: `"defaultValueExpression": "age({birthdate})"`. Keep a value in sync:
  `"setValueIf": "{same} = true", "setValueExpression": "{billingAddress}"`. Clear a value:
  `"resetValueIf": "{country} empty"`.
- Choices that depend on answers: `"choicesVisibleIf": "{item} anyof {likedFruits}"` (`{item}` is each choice value),
  or `"choicesFromQuestion": "likedFruits", "choicesFromQuestionMode": "selected"`.
- Triggers (survey level; the list you send replaces the old list):
  `{"type": "complete", "expression": "{age} < 16"}`,
  `{"type": "setvalue", "expression": "{hasCar} = false", "setToName": "carModel", "setValue": ""}`,
  `{"type": "copyvalue", "expression": "{same} = true", "fromName": "billing", "setToName": "shipping"}`,
  `{"type": "skip", "expression": "{nps} >= 9", "gotoName": "comments"}`,
  `{"type": "runexpression", "expression": "{a} notempty", "setToName": "b", "runExpression": "{a} * 2"}`.
- Completion text by condition: `"completedHtmlOnCondition": [{"expression": "{score} >= 8", "html": "Thanks!"}]`.
- Expression validator, on the question it checks:
  `"validators": [{"type": "expression", "expression": "{householdIncome} >= {income}", "text": "..."}]`.
- In a dynamic panel's template use `{panel.kidAge}` for a question of the same entry; in a matrix column use
  `{row.amount}`; `sumInArray({expenses}, 'amount')` sums a matrix column.
- Explaining logic: walk every `visibleIf`, `enableIf`, `requiredIf`, expression, calculated value, trigger and
  validator, and describe each in plain words with question titles; group them by page.
