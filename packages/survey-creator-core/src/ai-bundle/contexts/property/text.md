# Kind: text (a title, description, placeholder, error text, HTML content... and its translations)

Value: a map from locale to text: `{ "default": "How old are you?", "de": "Wie alt sind Sie?" }`. `"default"` is
the survey's default language; `context.target.locale` is the locale the author edits now; `currentValue` holds every
locale the text has. Locales you leave out stay unchanged; `""` removes that locale's text.

Rules:
- Rewrite / shorten / fix: change the editing locale's text only, unless the author asks for translations.
- Translate: add or change the requested locales; keep the default text. "Translate to all languages" means the
  locales in `context.locales.used`.
- Piping: `{questionName}` inserts an answer (`context.variables` lists the names). Keep every placeholder of the
  default text in every translation, untranslated. Never invent a name.
- `kindInfo.isHtml` true: the text is HTML (no scripts, no event attributes). Otherwise plain text; keep titles short
  (under 100 characters) and in the survey's tone.
