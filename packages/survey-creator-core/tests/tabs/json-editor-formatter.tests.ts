import { applyJsonFormatEdits, getJsonFormatEdits, hasSameJsonTokens, mapOffsetThroughJsonFormatEdits } from "../../src/components/tabs/json-editor-formatter";
import { SurveyJSON5 } from "../../src/json5";

function format(text: string, indentation: number | string = 2): string {
  const edits = getJsonFormatEdits(text, indentation);
  return !edits ? undefined : applyJsonFormatEdits(text, edits);
}

test("JSON formatter indents as JSON.stringify does", () => {
  const json = { title: "T", pages: [{ name: "p1", elements: [{ type: "checkbox", name: "q1", choices: [1, 2], validators: [] }] }], empty: {} };
  expect(format(JSON.stringify(json))).toBe(JSON.stringify(json, null, 2));
  expect(format(JSON.stringify(json), 4)).toBe(JSON.stringify(json, null, 4));
  expect(format(JSON.stringify(json), "\t")).toBe(JSON.stringify(json, null, "\t"));
  expect(getJsonFormatEdits(JSON.stringify(json, null, 2), 2)).toEqual([]);
});

test("JSON formatter needs no edits in the JSON5 text the creator writes", () => {
  const json = { pages: [{ name: "p1", elements: [{ type: "text", name: "q1", title: "It's \"quoted\"" }] }] };
  expect(getJsonFormatEdits(new SurveyJSON5().stringify(json, null, 2), 2)).toEqual([]);
});

test("JSON formatter keeps the comments", () => {
  const text = "{// survey\n\"title\":\"T\", // the title\n/* the pages\n   go here */\n\"pages\":[ ] /* none yet */,\"a\":/* inline */1\n// last\n}";
  const formatted = format(text);
  expect(formatted).toBe([
    "{ // survey",
    "  \"title\": \"T\", // the title",
    "  /* the pages",
    "   go here */",
    "  \"pages\": [] /* none yet */,",
    "  \"a\": /* inline */ 1",
    "  // last",
    "}"
  ].join("\n"));
  expect(getJsonFormatEdits(formatted, 2)).toEqual([]);
});

test("JSON formatter keeps a block comment next to what it comments", () => {
  const text = "{/* trails the brace */\"a\":1,/* trails the comma */\"b\":2,\n/* leads the key */\"c\":[/* in the array */3]}";
  const formatted = format(text);
  expect(formatted).toBe([
    "{ /* trails the brace */",
    "  \"a\": 1, /* trails the comma */",
    "  \"b\": 2,",
    "  /* leads the key */ \"c\": [ /* in the array */",
    "    3",
    "  ]",
    "}"
  ].join("\n"));
  expect(getJsonFormatEdits(formatted, 2)).toEqual([]);
});

test("JSON formatter keeps the values, the keys and their order as they are written", () => {
  const text = "{\"b\":1,\"1\":Infinity,\"n\":NaN,\"big\":12345678901234567890,\"b\":-0.50e+3,unquoted:'single, \\'quoted\\' {[:]}',\"s\":\"a\\\"b // c\"}";
  expect(format(text)).toBe([
    "{",
    "  \"b\": 1,",
    "  \"1\": Infinity,",
    "  \"n\": NaN,",
    "  \"big\": 12345678901234567890,",
    "  \"b\": -0.50e+3,",
    "  unquoted: 'single, \\'quoted\\' {[:]}',",
    "  \"s\": \"a\\\"b // c\"",
    "}"
  ].join("\n"));
});

test("JSON formatter keeps the line breaks of the text", () => {
  expect(format("{\r\n\"a\":[1,\r\n2]}")).toBe("{\r\n  \"a\": [\r\n    1,\r\n    2\r\n  ]\r\n}");
});

test("JSON formatter leaves a text that does not parse", () => {
  expect(getJsonFormatEdits("{\"a\":", 2)).toBeUndefined();
  expect(getJsonFormatEdits("{\"a\": 1 /* open", 2)).toBeUndefined();
  expect(getJsonFormatEdits("", 2)).toBeUndefined();
});

test("JSON formatter maps an offset to the same place in the formatted text", () => {
  const text = "{\"a\":1,   \"bc\":2}";
  const edits = getJsonFormatEdits(text, 2);
  const formatted = applyJsonFormatEdits(text, edits);
  const at = (source: string, part: string): number => source.indexOf(part);
  expect(mapOffsetThroughJsonFormatEdits(at(text, "bc") + 1, edits)).toBe(at(formatted, "bc") + 1);
  expect(mapOffsetThroughJsonFormatEdits(0, edits)).toBe(0);
  expect(mapOffsetThroughJsonFormatEdits(text.length, edits)).toBe(formatted.length);
  expect(mapOffsetThroughJsonFormatEdits(at(text, "1,") + 2, edits)).toBe(at(formatted, "1,") + 2);
  expect(mapOffsetThroughJsonFormatEdits(at(text, "1,") + 4, edits)).toBe(at(formatted, "1,") + 4);
});

test("JSON formatter tells a change of the white space from a change of a token", () => {
  const text = "{\"a\":1, // one\n\"b\":\"x y\"}";
  expect(hasSameJsonTokens(text, format(text))).toBeTruthy();
  expect(hasSameJsonTokens(text, text.replace("1", "12"))).toBeFalsy();
  expect(hasSameJsonTokens(text, text.replace("x y", "x  y"))).toBeFalsy();
  expect(hasSameJsonTokens(text, text.replace("// one", "// one more"))).toBeFalsy();
  expect(hasSameJsonTokens(text, text.slice(0, -1) + ",\"c\":2}")).toBeFalsy();
  expect(hasSameJsonTokens(text, "{\"a\":\"open")).toBeFalsy();
});
