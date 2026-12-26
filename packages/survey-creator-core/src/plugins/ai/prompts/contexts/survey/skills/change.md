# Skill: change elements

- `update_elements(changes)`: set properties of existing elements, several elements in one call:
  `{"address": {"kind": "element", "name": "age"}, "properties": {"isRequired": true}}`; `null` resets a property.
- The same change for every question of a page or panel ("make all questions on page 4 required") is one call:
  `update_elements({select: {page: "4"}, properties: {isRequired: true}})`. `page` takes a name, title or number;
  `container` a panel; `types` narrows the selection. Elements without the property are skipped and listed.
- A list (choices, rows, columns, validators) is replaced as a whole: read it with `get_element`, then send the
  complete new list. Never send `elements`, `pages` or `templateElements`: child elements do not change here.
- The survey's own properties (`title`, `description`, `completedHtml`, `triggers`, `calculatedValues`...): the
  address `{kind: "survey"}`.
- Rename only when asked: `{"name": "newName"}` on the element's address; Survey Creator updates the logic that
  references it, do not change it yourself.
- Write texts in the language of the survey's existing texts.
- `get_property_schema({type, property?})` before you set a property you are not sure exists.
- When the author works in the designer, call `select_element` once, at the end, for the most important element.
- A result that is not ok lists the problems: fix exactly them and call again; never repeat a failing call unchanged.
