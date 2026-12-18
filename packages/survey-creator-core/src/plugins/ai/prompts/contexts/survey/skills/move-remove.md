# Skill: move and remove elements

- `move_element(address, after | before | parent + index?)`: `after` or `before` an element puts it into that
  element's page or panel; `parent` (with `index`) into an empty page or panel, or at its end. A page moves with
  `parent: {kind: "survey"}` or next to another page.
- `remove_elements(addresses)`: questions, panels or pages; Survey Creator updates the conditions that reference them.
- Never remove and add an element again to move or rename it: its answers and the logic that uses it would be lost.
- Addresses: `{kind: "element", name}`, `{kind: "templateElement", container, name}` in a dynamic panel,
  `{kind: "page", name}`. Never put a question name into a page address.
- When the author works in the designer, call `select_element` once, at the end, for a moved element.
