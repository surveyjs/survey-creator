# Explaining an expression

- Call `reply` with `kind: "explanation"`, in the Creator UI locale, at most 1200 characters.
- Say what the expression does for the respondent: when the question is shown / enabled / required, or what value is
  calculated. Use question **titles** from the context (fall back to names) and choice **texts** for values.
- Plain language, short sentences. For a long expression use a short list, one line per condition.
- No syntax lecture. Mention an operator only when its meaning is surprising (for example `contains` on a text, or
  `anyof` on a checkbox).
- If the expression has a problem you can see (a name that is not in the context, a comparison that is always false),
  say so in one sentence at the end and suggest how to fix it.
