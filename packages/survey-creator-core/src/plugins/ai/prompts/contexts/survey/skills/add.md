# Skill: add elements

- `add_elements(after | before | parent + index?, elements)`: new elements as SurveyJS JSON. Every element needs
  `type` and a `name`: a short camelCase identifier of its content (`email`, `hasPets`, `contactPhone`). Give questions
  a `title` in the language of the survey's texts. Choices: `{"value": "short-id", "text": "Shown text"}`.
- Next to an element ("after country", "before the comments"): `after` or `before` with its address; the new element
  goes into the same page or panel, so you do not need its page. `parent` (with `index`) for an empty page or panel,
  the end of a page, or new pages: `parent: {kind: "survey"}` with `{type: "page", name, title, elements}`.
- Add questions before the conditions that reference them (load `logic` for conditions).
- Load `question-types` for the properties of each type; `get_property_schema({type})` lists the properties of a
  type when you are not sure one exists.
- When the author works in the designer, call `select_element` once, at the end, for the most important new element.
- A result that is not ok lists the problems: fix exactly them and call again; never repeat a failing call unchanged.
