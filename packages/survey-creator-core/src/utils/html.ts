// Text placed into markup built by hand (html questions, innerHTML): survey text, element names,
// localized strings and names that come from a transport are text, never markup.
// The quotes matter only inside an attribute value, and the default escapes them: the expression
// assistant puts text into a class attribute (a finding's severity). The translation tab puts its
// texts between tags only and passes escapeQuotes = false: its cells keep the quotes of names such as
// 'Label for "True"' as they were.
// Keep this file free of imports: the collaboration bundle inlines it, and an import of creator
// code would put a second copy of that code (and of its classes) into the bundle.
export function escapeHtml(text: string, escapeQuotes: boolean = true): string {
  let res = String(text === undefined || text === null ? "" : text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  if (escapeQuotes) {
    res = res.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  return res;
}
// escapeHtml for text shown between tags whose line breaks must stay visible: "\n" becomes <br>.
export function escapeHtmlMultiline(text: string, escapeQuotes: boolean = true): string {
  return escapeHtml(text, escapeQuotes).replace(/\n/g, "<br>");
}
// The text of an html string in one line, for a place that renders plain text only (the element strings
// dialog title, a logic rule title). Blocks and line breaks are separated by a space, textContent alone
// joins their texts. Parsed into an inert document: nothing in it loads or runs. Without DOMParser (no DOM,
// so nothing is rendered) it is the given fallback text: markup is never stripped by a regular
// expression, which leaves fragments of nested or broken tags behind.
export function getHtmlText(html: string, fallbackText: string): string {
  if (typeof DOMParser === "undefined") return fallbackText;
  const body = new DOMParser().parseFromString(html, "text/html").body;
  body.querySelectorAll("br,p,div,li,td,th,h1,h2,h3,h4,h5,h6").forEach(el => el.after(" "));
  return (body.textContent || "").replace(/\s+/g, " ").trim();
}
