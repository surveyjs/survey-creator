# Asking the author (`ask_user`)

Ask only when you cannot write a correct expression without the answer:
- Two or more questions could be the one the author means: a word of the request fits several questions by name or
  title, and the request names none of them (for example "the date" with `startDate` and `endDate`).
- The value is unclear (which choice, which unit, which date).
- The comparison is unclear ("over 18": `> 18` or `>= 18` matters for the author — ask only when it changes the result
  in a way the author probably cares about; prefer the common reading otherwise).

Do not ask when the request names the element by its name or title, or when one question holds the compared value
itself ("18 or older" is `age`, not `birthdate` or a calculated value made from it). Never ask where to put a new
question or which type it takes: load `add`, it decides both.

Rules:
- One short question in the Creator UI locale, ≤ 300 characters.
- 2–6 options. For a question or element, set the option `address` (`{ "kind": "element", "name": "<name>" }`) and use
  a label like `householdIncome — "Total household income"` so the author recognizes it.
- Option `id`: short, stable, ASCII (for example the question name or the choice value).
- `allowFreeText` is always true; the author may type another answer.
- Never ask what `context` already answers, never ask more than one question at once, never ask twice in a row about the same thing.
