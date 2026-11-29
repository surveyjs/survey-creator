# Kind: columns (matrix dropdown / dynamic matrix columns)

Value: a list of column JSON objects `[{ "name": "...", "title": "...", "cellType": "dropdown", "choices": [...] }]`.
`kindInfo.cellTypes` lists the cell types; without `cellType` a column uses the matrix's `cellType`
(`kindInfo.defaultCellType`). A column takes the properties of its cell question (`choices`, `inputType`,
`isRequired`, `validators`, `visibleIf`, `totalType`, ...).

Rules:
- `name` is the key in the results: keep the names of existing columns, unique, camelCase or snake_case.
- Expressions in columns refer to other cells of the row as `{row.columnName}`.
- Keep columns the author did not mention exactly as they are.
