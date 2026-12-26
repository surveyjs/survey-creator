# Kind: logicItem (one Logic tab item: a condition and the actions it controls)

Value: `{ "expression": "{age} >= 18", "actions": [ { "type": "question_visibility", "target": "driverLicense" },
{ "type": "trigger_setvalue", "setToName": "isAdult", "setValue": true } ] }`.

- `expression` is a SurveyJS condition (load `expression-syntax` if unsure); it decides every action of the item.
- `kindInfo.actionTypes` lists the action types. Element actions (`question_visibility`, `question_enable`,
  `question_require`, `panel_visibility`, `page_visibility`, `column_visibility`, ...) need `target`: the element
  name (`matrix.column` for a column). They make the condition the element's `visibleIf` / `enableIf` /
  `requiredIf`. Trigger actions (`trigger_complete`, `trigger_setvalue`, `trigger_copyvalue`, `trigger_skip`,
  `trigger_runExpression`) take the trigger's properties (`setToName`, `setValue`, `fromName`, `gotoName`,
  `runExpression`).
- `currentValue` is the item now (an empty expression and no actions: a new item). Keep the actions the author did
  not mention.
- Names come from `context.variables`; compare choices by value.
- An action whose property already has another condition replaces it; you get a warning, mention it in `summary`.
