import { FunctionFactory, surveyLocalization } from "survey-core";
import { editorLocalization } from "../src/editorLocalization";
import { setEditorLocaleStrings } from "./editor-locale-stub";

// survey-core's FunctionFactory looks up function descriptions for a non-English locale in its own locale strings,
// then asks Survey Creator through surveyLocalization.onGetExternalString, then falls back to its English strings.

const coreEnglish = (): any => surveyLocalization.getLocaleStrings("en").expressionFunctions;

test("Function descriptions: the creator's locale strings are used for a non-English locale", () => {
  const restoreDe = setEditorLocaleStrings("de", {
    expressionFunctions: { age: { description: "Age (de)", params: { birthdate: "Birth date (de)" } } }
  });
  try {
    expect(FunctionFactory.Instance.getFunctionDescription("age", "de")).toBe("Age (de)");
    expect(FunctionFactory.Instance.getParameterDescription("age", "birthdate", "de")).toBe("Birth date (de)");
    expect(FunctionFactory.Instance.getFunctionDescription("age", "de-AT")).toBe("Age (de)");
  } finally {
    restoreDe();
  }
});
test("Function descriptions: English comes from survey-core", () => {
  const age = coreEnglish().age;
  expect(age.description).toBeTruthy();
  expect(age.params.birthdate).toBeTruthy();
  expect(editorLocalization.defaultLocale).toBe("en");
  for (const locale of ["en", ""]) {
    expect(FunctionFactory.Instance.getFunctionDescription("age", locale)).toBe(age.description);
    expect(FunctionFactory.Instance.getParameterDescription("age", "birthdate", locale)).toBe(age.params.birthdate);
  }
});
test("Function descriptions: a locale without a translation falls back to survey-core's English", () => {
  const age = coreEnglish().age;
  // A locale the creator has no strings for
  expect(FunctionFactory.Instance.getFunctionDescription("age", "xx")).toBe(age.description);
  expect(FunctionFactory.Instance.getParameterDescription("age", "birthdate", "xx")).toBe(age.params.birthdate);
  // A registered creator locale without the section (the hook answered "description" / "birthdate" before)
  const restoreDe = setEditorLocaleStrings("de", { ed: { addNewQuestion: "Add question (de)" } });
  try {
    expect(FunctionFactory.Instance.getFunctionDescription("age", "de")).toBe(age.description);
    expect(FunctionFactory.Instance.getParameterDescription("age", "birthdate", "de")).toBe(age.params.birthdate);
  } finally {
    restoreDe();
  }
  // A locale that translates another function only
  const restoreFr = setEditorLocaleStrings("fr", {
    expressionFunctions: { iif: { description: "If (fr)" } }
  });
  try {
    expect(FunctionFactory.Instance.getFunctionDescription("iif", "fr")).toBe("If (fr)");
    expect(FunctionFactory.Instance.getFunctionDescription("age", "fr")).toBe(age.description);
    expect(FunctionFactory.Instance.getParameterDescription("age", "birthdate", "fr")).toBe(age.params.birthdate);
  } finally {
    restoreFr();
  }
});
