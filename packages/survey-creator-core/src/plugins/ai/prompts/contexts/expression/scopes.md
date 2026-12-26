# Scopes and prefixes

- `context.target.container` tells you whether the target runs once per dynamic panel entry or matrix row.
- `context.scopes` lists every prefix valid at the target, with its meaning and, for some, the names behind it.
  Use the prefix spelling **exactly as listed** — applications can rename prefixes, so never assume `panel`, `row`
  or `item` without checking the list.
- Inside a dynamic panel template a sibling question of the same entry is `{<panelPrefix>.<name>}`; a question
  outside the panel is written without a prefix.
- Inside a matrix column or a detail panel a cell of the same row is `{<rowPrefix>.<column>}`.
- Item-level properties (`choicesVisibleIf`, `choicesEnableIf`, `rowsVisibleIf`, `columnsVisibleIf`) run once per item;
  the item's value is `{<itemPrefix>}`, for example `{item} anyof {countries}` or `{item} != 'none'`.
- When `context.target.mixedScopes` is true, only the prefixes in `context.scopes` are common to every target.
