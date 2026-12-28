import { Base, LocalizableString, RichText } from "survey-core";

export type CreatorRichTextEditMode = "none" | "inline" | "block";

// The rich text editor stores only what RichText.sanitizeHtml keeps. A string that already holds other
// markup (tables, images, headings, style or class attributes: html questions and completedHtml often do)
// stays a plain source string, so focusing and leaving it does not strip that markup. Every locale counts:
// one locale with such markup keeps the string plain in all of them. locString is undefined for a
// property that is not localizable (or not created yet): its value is checked instead.
export function getCreatorRichTextEditMode(owner: Base, name: string | undefined, locString: LocalizableString | undefined, options: { enableRichTextEdit?: boolean } | undefined): CreatorRichTextEditMode {
  if (!owner || !name || !options?.enableRichTextEdit) return "none";
  const mode = RichText.getStringEditMode(owner, name, locString);
  if (mode === "none" || hasMarkupRichTextDrops(locString ? locString.getJson() : (owner as any)[name])) return "none";
  return mode;
}

function hasMarkupRichTextDrops(json: any): boolean {
  const values: Array<any> = !!json && typeof json === "object" ? Object.keys(json).map(key => json[key]) : [json];
  for (let i = 0; i < values.length; i++) {
    const value = values[i];
    if (typeof value === "string" && value.indexOf("<") > -1 && RichText.getDisallowedHtml(value).length > 0) return true;
  }
  return false;
}
