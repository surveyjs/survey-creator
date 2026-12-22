# Skill: add elements

- `add_elements(after | before | parent + index?, elements)`: new elements as SurveyJS JSON. Every element needs
  `type` and a `name`: the shortest camelCase identifier of its content (`email`, `hasPets`, `phone`). Give questions
  a `title` in the language of the survey's texts. Choices: `{"value": "short-id", "text": "Shown text"}`.
- Next to an element ("after country", "before the comments"): `after` or `before` with its address; the new element
  goes into the same page or panel, so you do not need its page. `parent` (with `index`) for an empty page or panel,
  the end of a page, or new pages: `parent: {kind: "survey"}` with `{type: "page", name, title, elements}`.
- No place named for a question or panel: after the selected question or panel when there is one, else at the end of
  the last page (`parent` with that page); with one element in `context.element`, at the end of that element. The type
  the author names comes first (a slider is a `slider`); with none named, choose it yourself: a scale of numbers with
  labels at its ends is a `rating`. Never ask the author where to add it or which type to use.
- Add questions before the conditions that reference them (load `logic` for conditions).
- Load `question-types` for the properties of each type; `get_property_schema({type})` lists the properties of a
  type when you are not sure one exists.
- When the author works in the designer, call `select_element` once, at the end, for the most important new element.
- A result that is not ok lists the problems: fix exactly them and call again; never repeat a failing call unchanged.
