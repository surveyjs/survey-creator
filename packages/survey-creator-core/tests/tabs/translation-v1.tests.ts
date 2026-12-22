import {
  SurveyModel,
  Question,
  QuestionTextModel,
  QuestionCheckboxModel,
  surveyLocalization,
  SurveyTriggerComplete,
  RegexValidator,
  QuestionMatrixDropdownModel,
  QuestionMultipleTextModel,
  Serializer
} from "survey-core";
import {
  Translation,
  TranslationGroup,
  TranslationItem,
  TranslationItemString
} from "../../src/components/tabs/translation";
import { parse } from "papaparse";
import { settings } from "../../src/creator-settings";

import "survey-core/survey.i18n";

test("Text question localization properties", () => {
  const question: QuestionTextModel = new QuestionTextModel("q1");
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  expect(group.items.length >= 4).toBeTruthy();
});
test("Test question choices localization", () => {
  const question: QuestionCheckboxModel = new QuestionCheckboxModel("q1");
  question.choices = ["item1", { value: "item2", text: "text 2" }];
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  let choices: TranslationGroup = null;
  for (let i = 0; i < group.groups.length; i++) {
    if (group.groups[i].name == "choices") {
      choices = group.groups[i];
      break;
    }
  }
  expect(choices).toBeTruthy();
  expect(choices.items).toHaveLength(4);
  expect(choices.items[0].name).toEqual("item1");
  expect(choices.items[1].name).toEqual("item1.commentPlaceholder");
  expect(choices.items[2].name).toEqual("item2");
});
test("Question choices localization with value=0", () => {
  const question: QuestionCheckboxModel = new QuestionCheckboxModel("q1");
  question.choices = [{ value: 0, text: "text 1" }, { value: 1, text: "text 2" }];
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  let choices: TranslationGroup = null;
  for (let i = 0; i < group.groups.length; i++) {
    if (group.groups[i].name == "choices") {
      choices = group.groups[i];
      break;
    }
  }
  expect(choices).toBeTruthy();
  expect(choices.items).toHaveLength(4);
  expect(choices.items[0].name).toEqual(0);
  expect(choices.items[1].name).toBe("0.commentPlaceholder");
  expect(choices.items[2].name).toEqual(1);
});

test("Survey child groups", () => {
  const survey: SurveyModel = new SurveyModel();
  const translation: Translation = new Translation(survey);
  const root: TranslationGroup = new TranslationGroup(
    "root",
    survey,
    translation
  );
  expect(root.groups).toHaveLength(0);
  survey.addNewPage("p1");
  const q: Question = survey.pages[0].addNewQuestion("text", "q1");
  q.title = "some value";
  root.reset();
  expect(root.groups).toHaveLength(1);
  expect(root.items).toHaveLength(1);
  expect(root.groups[0].obj.getType()).toEqual("page");
  root.reset();
  expect(root.groups).toHaveLength(1);
  expect(root.groups[0].groups).toHaveLength(1);
  expect(root.groups[0].groups[0].showHeader).toBeTruthy();
});
test("Survey child groups, #2", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("p1");
  const question: QuestionTextModel = <QuestionTextModel>(
    survey.pages[0].addNewQuestion("text", "q1")
  );
  const translation: Translation = new Translation(survey);
  translation.showAllStrings = true;
  expect(translation.getSelectedLocales()).toHaveLength(0);
  expect(translation.locales).toHaveLength(1);
  question.locTitle.setLocaleText("de", "Deutch text");
  translation.reset();
  expect(translation.locales).toHaveLength(2);
  translation.addLocale("fr");
  translation.addLocale("de");
  expect(translation.locales).toHaveLength(3);
});
test("get locales", () => {
  const survey: SurveyModel = new SurveyModel({
    title: { default: "t1", de: "dfdfdf" },
    description: "text1"
  });
  const translation: Translation = new Translation(survey);
  translation.showAllStrings = true;
  expect(translation.locales).toHaveLength(2);
});
test("Localization strings editing", () => {
  const question: QuestionTextModel = new QuestionTextModel("q1");
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  const item: TranslationItem = <TranslationItem>group.items[1];
  question[item.name] = "textEn";
  const valEnglish: TranslationItemString = item.values("");
  const valFrench: TranslationItemString = item.values("fr");
  expect(valEnglish.text).toEqual("textEn");
  expect(valFrench.text).toEqual("");
  valEnglish.text = "textEnUpdated";
  valFrench.text = "textFranceNew";
  expect(question[item.name]).toEqual("textEnUpdated");
  expect(item.locString.getLocaleText("fr")).toEqual("textFranceNew");
});
test("Translation for adding", () => {
  const translation: Translation = new Translation(new SurveyModel());
  translation.showAllStrings = true;
  const locales: any = surveyLocalization.locales;
  const count: number = Object.keys(locales).length;
  expect(translation.getSurveyLocales()[0]).toHaveLength(count);
  translation.addLocale("de");
  expect(translation.locales).toHaveLength(2);
  translation.addLocale("fr");
  expect(translation.locales).toHaveLength(3);
  expect(translation.locales[2]).toEqual("fr");
});
test("Do not reset locales on reset", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("page1");
  survey.pages[0].addNewQuestion("checkbox", "question1");
  const translation: Translation = new Translation(survey);
  translation.addLocale("fr");
  translation.addLocale("de");
  expect(translation.locales).toHaveLength(3);
  translation.reset();
  expect(translation.locales).toHaveLength(3);
});
test("get/set the selected locales", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("page1");
  survey.pages[0].addNewQuestion("checkbox", "question1");
  const translation: Translation = new Translation(survey);
  translation.addLocale("fr");
  translation.addLocale("de");
  translation.addLocale("it");
  translation.setSelectedLocales(null);
  expect(translation.getSelectedLocales()).toHaveLength(0);
  translation.setSelectedLocales(["fr", "it"]);
  expect(translation.getSelectedLocales()).toHaveLength(2);
  expect(translation.getSelectedLocales()[0]).toEqual("fr");
  translation.setSelectedLocales(["de", "it"]);
  expect(translation.getSelectedLocales()).toHaveLength(2);
  expect(translation.getSelectedLocales()[0]).toEqual("de");
  expect(translation.getSelectedLocales()).toHaveLength(2);
});
test("disable locales", () => {
  const survey: SurveyModel = new SurveyModel({
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "checkbox",
            name: "question1",
            title: {
              default: "question 1",
              fr: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              it: "quéstion 1", // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
              es: "quéstion 1" // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
            },
            choices: ["item1", "item2", "item3"]
          }
        ]
      }
    ]
  });
  surveyLocalization.supportedLocales = ["", "fr"];
  const translation: Translation = new Translation(survey);
  translation.reset();
  const locales: string[] = translation.locales;
  expect(locales).toHaveLength(4);
  expect(translation.localesQuestion.visibleRows).toHaveLength(3 + 1);
  expect(translation.getSelectedLocales()).toHaveLength(3);
  surveyLocalization.supportedLocales = [];
});
test("get/set the selected locales with inactive translation tab", () => {
  const survey: SurveyModel = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "q1",
        title: { default: "t", de: "de_t", fr: "fr_t", it: "it_d" }
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.setSelectedLocales(["de", "it"]);
  expect(translation.getSelectedLocales()).toHaveLength(2);
  expect(translation.getSelectedLocales()).toContain("de");
  expect(translation.getSelectedLocales()).toContain("it");
});
test("Translation show All strings", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.completedHtml = "Test";
  survey.addNewPage("page1");
  survey.pages[0].title = "title1";
  survey.pages[0].addNewQuestion("checkbox", "question1");
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.root.locItems).toHaveLength(1);
  expect(translation.root.groups).toHaveLength(1);
  const pageGroup: TranslationGroup = translation.root.groups[0];
  expect(pageGroup.groups).toHaveLength(1);
  expect(pageGroup.locItems).toHaveLength(1);
  const questionGroup: TranslationGroup = pageGroup.groups[0];
  expect(questionGroup.groups).toHaveLength(1);
  expect(questionGroup.locItems).toHaveLength(1);
});

test("Do not add group if there is no items in it.", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.triggers.push(new SurveyTriggerComplete());
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.root.groups).toHaveLength(0);
});
test("Question validators name", () => {
  const question: QuestionTextModel = new QuestionTextModel("q1");
  question.validators.push(new RegexValidator(""));
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  expect(group.groups[0].name).toEqual("validators[0]");
});

test("Default locale name", () => {
  let survey: SurveyModel = new SurveyModel();
  const translation: Translation = new Translation(survey);
  expect(translation.getLocaleName("")).toEqual("Default (English)");
  surveyLocalization.defaultLocale = "de";
  surveyLocalization.localeNamesInEnglish["de"] = "German";
  survey = new SurveyModel();
  survey.locale = "de";
  translation.survey = survey;
  expect(translation.getLocaleName("")).toEqual("Default (Deutsch)");
  expect(translation.getLocaleName("", true)).toEqual("Default (German)");
  surveyLocalization.defaultLocale = "en";
});

test("Add properties for columns", () => {
  const question: QuestionMatrixDropdownModel = new QuestionMatrixDropdownModel(
    "q1"
  );
  question.addColumn("col1");
  question.columns[0].cellType = "dropdown";
  question.columns[0]["choices"] = ["1", "2"];
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  const column0Group: TranslationGroup = group.groups[0];
  expect(column0Group.groups).toHaveLength(1);
});

test("Do not allow translate choices with numbers", () => {
  const question: QuestionMatrixDropdownModel = new QuestionMatrixDropdownModel(
    "q1"
  );
  question.choices = [1, 2, 3];
  const translation: Translation = new Translation(new SurveyModel());
  const group: TranslationGroup = new TranslationGroup(
    question.name,
    question,
    translation
  );
  expect(group.groups).toHaveLength(0);
});
test("Filter by Page", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("Page 1");
  survey.pages[0].title = "title1";
  survey.addNewPage("Page 2");
  survey.pages[1].title = "title2";
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.root.groups).toHaveLength(2);
  translation.filteredPage = survey.pages[0];
  // The survey's own strings are shown with the first page: the root stays the survey and the
  // other pages are filtered out of it.
  expect(translation.root.obj).toEqual(survey);
  expect(translation.root.groups).toHaveLength(1);
  expect(translation.root.groups[0].obj.name).toEqual("Page 1");
  translation.filteredPage = survey.pages[1];
  expect(translation.root.obj.name).toEqual("Page 2");
  translation.filteredPage = null;
  expect(translation.root.groups).toHaveLength(2);
});
test("MultipleText question", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("Page 1");
  const question: QuestionMultipleTextModel = new QuestionMultipleTextModel(
    "q1"
  );
  question.addItem("i1", "item 1");
  question.addItem("i2", "item 2");
  survey.pages[0].addQuestion(question);
  const translation: Translation = new Translation(survey);
  translation.filteredPage = survey.pages[0];
  const qGroup: TranslationGroup = translation.root.groups[0].groups[0];
  expect(qGroup).toBeTruthy();
  expect(qGroup.groups).toHaveLength(2);
  expect(qGroup.groups[0].items[0].name).toEqual("title");
});
test("Import from array", () => {
  let survey = new SurveyModel({
    elements: [
      {
        type: "matrixdropdown",
        name: "question1",
        columns: [
          {
            name: "col1",
            title: {
              default: "col1 en",
              de: "col1 de"
            },
            cellType: "dropdown",
            isRequired: true,
            choices: [
              {
                value: "item1",
                text: {
                  default: "item en",
                  de: "item de"
                }
              }
            ]
          },
          {
            name: "col2"
          },
          {
            name: "col3"
          }
        ],
        choices: [1, 2, 3, 4, 5],
        rows: [
          {
            value: "item1",
            text: {
              default: "Row 1",
              de: "Row 1-de"
            }
          }
        ]
      }
    ]
  });
  const translation: Translation = new Translation(survey);

  translation.importFromNestedArray([
    ["description ↓ - language →", "default", "de"], // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
    ["survey.page1.question1.title", "question1_1", ""],
    ["survey.page1.question1.col1.title", "col1 en1", "col1 de1"]
  ]);
  let question = <QuestionMatrixDropdownModel>(
    survey.getQuestionByName("question1")
  );
  let column = question.columns[0];
  expect(question.title).toEqual("question1_1");
  expect(column.title).toEqual("col1 en1");
  expect(column.locTitle.getLocaleText("")).toEqual("col1 en1");
  expect(column.locTitle.getLocaleText("de")).toEqual("col1 de1");
});

test("Export to array", () => {
  const survey: SurveyModel = new SurveyModel({
    elements: [
      {
        type: "matrixdropdown",
        name: "question1",
        columns: [
          {
            name: "col1",
            title: {
              default: "col1 en",
              de: "col1 de"
            },
            cellType: "dropdown",
            isRequired: true,
            choices: [
              {
                value: "item1",
                text: {
                  default: "item en",
                  de: "item de"
                }
              }
            ]
          },
          {
            name: "col2"
          },
          {
            name: "col3"
          }
        ],
        choices: [1, 2, 3, 4, 5],
        rows: [
          {
            value: "item1",
            text: {
              default: "Row 1",
              de: "Row 1-de"
            }
          }
        ]
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.reset();
  let exported;
  parse(translation.exportToCSV(), {
    complete: function (results, file) {
      exported = results.data;
    }
  });

  expect(exported).toHaveLength(7);
  expect(exported[0]).toEqual(["description ↓ - language →", "default", "de"]); // eslint-disable-line surveyjs/eslint-plugin-i18n/only-english-or-code
  expect(exported[1]).toEqual([
    "survey.page1.question1.title",
    "question1",
    ""
  ]);
});
test("Export settings.translation.prefix", () => {
  var survey = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          default: "title en",
          de: "title de"
        }
      }
    ]
  });
  var translation = new Translation(survey);
  translation.reset();
  const exportStr1 = translation.exportToCSV();
  const oldExportPrefix = settings.translation.exportPrefix;
  settings.translation.exportPrefix = "12345;";
  const exportStr2 = translation.exportToCSV();
  expect(exportStr2).toEqual("12345;" + exportStr1);
  settings.translation.exportPrefix = oldExportPrefix;
});
test("Merging a locale with default", () => {
  surveyLocalization.defaultLocale = "de";
  const survey: SurveyModel = new SurveyModel({
    locale: "de",
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question2",
        title: {
          default: "title default",
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question3",
        title: {
          default: "title default",
          fr: "title fr"
        }
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(3);
  expect(translation.locales).toContain("de");
  expect(translation.canMergeLocaleWithDefault).toBeTruthy();
  expect(translation.mergeLocaleWithDefaultText).toEqual(
    "Merge Deutsch with default locale"
  );
  translation.mergeLocaleWithDefault();
  expect(translation.locales).toHaveLength(2);
  expect(translation.canMergeLocaleWithDefault).toBeFalsy();
  expect(translation.mergeLocaleWithDefaultText).toEqual("");
  translation.addLocale("de");
  expect(translation.canMergeLocaleWithDefault).toBeTruthy();
  surveyLocalization.defaultLocale = "en";
});
test("Merging a locale with default - no reset", () => {
  surveyLocalization.defaultLocale = "de";
  const survey: SurveyModel = new SurveyModel({
    locale: "de",
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question2",
        title: {
          default: "title default",
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question3",
        title: {
          default: "title default",
          fr: "title fr"
        }
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.mergeLocaleWithDefault();
  expect(translation.locales).toHaveLength(2);
  expect(translation.canMergeLocaleWithDefault).toBeFalsy();
  surveyLocalization.defaultLocale = "en";
});
test("Custom localizable property in question", () => {
  Serializer.addProperty("question", {
    name: "customProp",
    isLocalizable: true
  });
  const question: QuestionTextModel = new QuestionTextModel("q1");
  question["customProp"] = "some text";
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  const titleItem: TranslationItem = <TranslationItem>(
    group.getItemByName("title")
  );
  const customPropItem: TranslationItem = <TranslationItem>(
    group.getItemByName("customProp")
  );
  expect(titleItem).toBeTruthy();
  expect(customPropItem).toBeTruthy();
  expect(customPropItem.name).toEqual("customProp");
  Serializer.removeProperty("question", "customProp");
});
test("Custom localizable property in itemvalue", () => {
  Serializer.addProperty("itemvalue", {
    name: "customProp",
    isLocalizable: true
  });
  const question: QuestionCheckboxModel = new QuestionCheckboxModel("q1");
  question.choices = ["1", "2"];
  question.choices[0].text = "text";
  question.choices[1].text = "text 2";
  question.choices[1].customProp = "some text";
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  const choicesGroup: TranslationGroup = <TranslationGroup>(
    group.getItemByName("choices")
  );
  expect(choicesGroup).toBeTruthy();
  expect(choicesGroup.isGroup).toBeTruthy();
  expect(choicesGroup.items).toHaveLength(6);
  expect(choicesGroup.items[0].name).toEqual("1");
  expect(choicesGroup.items[1].name).toEqual("1.customProp");
  expect(choicesGroup.items[2].name).toEqual("1.commentPlaceholder");
  expect(choicesGroup.items[3].name).toEqual("2");
  expect(choicesGroup.items[4].name).toEqual("2.customProp");
  expect(choicesGroup.items[5].name).toEqual("2.commentPlaceholder");
  Serializer.removeProperty("itemvalue", "customProp");
});

test("Add pages as a custom property, it should not produce the error, Bug#991", () => {
  Serializer.addProperty("page", {
    name: "pages:surveypages",
    className: "page",
    category: "general",
    displayName: "Page order",
    onGetValue: function (obj) {
      return !!obj && !!obj.survey ? obj.survey.pages : [];
    },
    onSetValue: function (obj) {
      //Do nothing
    },
    isSerializable: false
  });
  const survey: SurveyModel = new SurveyModel({
    locale: "de",
    elements: [
      {
        type: "text",
        name: "question1",
        title: {
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question2",
        title: {
          default: "title default",
          de: "title de",
          fr: "title fr"
        }
      },
      {
        type: "text",
        name: "question3",
        title: {
          default: "title default",
          fr: "title fr"
        }
      }
    ]
  });
  const translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.locales).toHaveLength(3);
  Serializer.removeProperty("page", "pages");
});
test("Show questions as they are in survey. Do not sort them", () => {
  const oldValue = settings.translation.sortByName;
  settings.translation.sortByName = true;

  const survey: SurveyModel = new SurveyModel({
    elements: [
      {
        type: "text",
        name: "question2"
      },
      {
        type: "text",
        name: "question1",
        title: {
          default: "title",
          de: "title de"
        }
      }
    ]
  });
  let translation: Translation = new Translation(survey);
  translation.reset();
  expect(translation.root.groups).toHaveLength(1);
  let group: TranslationGroup = translation.root.groups[0];
  expect(group.items).toHaveLength(2);
  expect(group.items[0].name).toEqual("question1");
  expect(group.items[1].name).toEqual("question2");
  settings.translation.sortByName = false;
  translation = new Translation(survey);
  translation.reset();
  group = translation.root.groups[0];
  expect(group.items[0].name).toEqual("question2");
  expect(group.items[1].name).toEqual("question1");
  settings.translation.sortByName = true;

  settings.translation.sortByName = oldValue;
});
test("Localize the group and item text", () => {
  const question: QuestionCheckboxModel = new QuestionCheckboxModel("q1");
  question.choices = ["item1", { value: "item2", text: "text 2" }];
  const group: TranslationGroup = new TranslationGroup(question.name, question);
  let choices: TranslationGroup = null;
  for (let i = 0; i < group.groups.length; i++) {
    if (group.groups[i].name == "choices") {
      choices = group.groups[i];
      break;
    }
  }
  expect(choices);
  expect(choices.text).toEqual("Choices");
});

test("check LocalizableStrings/dataList property", () => {
  const survey: SurveyModel = new SurveyModel();
  survey.addNewPage("page1");
  const q1: QuestionTextModel = <QuestionTextModel>(
    survey.pages[0].addNewQuestion("text", "q1")
  );
  q1.dataList = ["en1", "en2"];
  const translation: Translation = new Translation(survey);
  translation.reset();
  const root: TranslationGroup = translation.root;
  expect(root.groups).toHaveLength(1);
  const q1G: TranslationGroup = root.groups[0].groups[0];
  const item: TranslationItem = <TranslationItem>q1G.items.filter((item) => {
    if (item.name == "dataList") return item;
  })[0];
  expect(item);
  expect(item.name).toEqual("dataList");
  expect(item.values("").text).toEqual("en1\nen2");
});
test("Do not translate url properties", () => {
  const survey = new SurveyModel();
  const group: TranslationGroup = new TranslationGroup("root", survey);
  const logo = group.items.find(item => item.name === "logo");
  expect(logo).toBeFalsy();
});
// "Size" in German, with the two letters Excel breaks.
const csvGerman = "Gr\u00f6\u00dfe";
function exportCSVFileBytes(translation: Translation): Promise<Uint8Array> {
  const nav: any = window.navigator;
  let blob: Blob = undefined;
  nav.msSaveOrOpenBlob = () => {};
  nav.msSaveBlob = (b: Blob) => { blob = b; };
  try {
    translation.exportToSCVFile("survey_translation.csv");
  } finally {
    delete nav.msSaveOrOpenBlob;
    delete nav.msSaveBlob;
  }
  return new Promise<Uint8Array>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(<ArrayBuffer>reader.result));
    reader.readAsArrayBuffer(blob);
  });
}
test("The exported CSV file starts with a UTF-8 byte order mark, exportToCSV() does not, #8297", async () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: { default: "Size", de: csvGerman } }]
  });
  const translation = new Translation(survey);
  translation.reset();
  const csv = translation.exportToCSV();
  expect(csv.charCodeAt(0)).not.toBe(0xfeff);
  const fileBytes = await exportCSVFileBytes(translation);
  expect(Array.from(fileBytes.subarray(0, 4))).toEqual([0xef, 0xbb, 0xbf, "d".charCodeAt(0)]);
  expect(new TextDecoder("utf-8").decode(fileBytes)).toBe(csv);

  const oldExportPrefix = settings.translation.exportPrefix;
  settings.translation.exportPrefix = "\uFEFF";
  let prefixedBytes: Uint8Array;
  try {
    prefixedBytes = await exportCSVFileBytes(translation);
  } finally {
    settings.translation.exportPrefix = oldExportPrefix;
  }
  expect(Array.from(prefixedBytes.subarray(0, 4))).toEqual([0xef, 0xbb, 0xbf, "d".charCodeAt(0)]);
});
function importCSVBytes(translation: Translation, bytes: Array<number>): Promise<void> {
  return new Promise<void>((resolve) => {
    translation.importFinishedCallback = () => resolve();
    translation.importFromCSVFile(new File([new Uint8Array(bytes)], "survey_translation.csv", { type: "text/csv" }));
  });
}
function asciiBytes(text: string): Array<number> {
  return text.split("").map(ch => ch.charCodeAt(0));
}
test("CSV import decodes a file Excel re-saved in Windows-1252, #8297", async () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: "Size" }]
  });
  const translation = new Translation(survey);
  translation.reset();
  // The German word in Windows-1252: 0xF6 and 0xDF are not valid UTF-8.
  const bytes = asciiBytes("description,default,de\r\nsurvey.page1.q1.title,Size,Gr")
    .concat([0xf6, 0xdf]).concat(asciiBytes("e\r\n"));
  await importCSVBytes(translation, bytes);
  const q1 = survey.getQuestionByName("q1");
  expect(q1.locTitle.getLocaleText("de")).toBe(csvGerman);
  expect(q1.locTitle.getLocaleText("de")).not.toContain("\ufffd");
});
test("CSV import keeps reading UTF-8 files, with and without a byte order mark, #8297", async () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: "Size" }, { type: "text", name: "q2", title: "Width" }]
  });
  const translation = new Translation(survey);
  translation.reset();
  const encoder = new TextEncoder();
  await importCSVBytes(translation, Array.from(encoder.encode("description,default,de\r\nsurvey.page1.q1.title,Size," + csvGerman + "\r\n")));
  expect(survey.getQuestionByName("q1").locTitle.getLocaleText("de")).toBe(csvGerman);
  await importCSVBytes(translation, Array.from(encoder.encode("\ufeffdescription,default,de\r\nsurvey.page1.q2.title,Width,Breite " + csvGerman + "\r\n")));
  expect(survey.getQuestionByName("q2").locTitle.getLocaleText("de")).toBe("Breite " + csvGerman);
});
test("CSV import takes the ANSI code page of a file that is not UTF-8 from its locale columns, #8297", async () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: "Size" }, { type: "text", name: "q2", title: "Width" }]
  });
  const translation = new Translation(survey);
  translation.reset();
  // "Size" in Russian, in Windows-1251. The "de" column comes first: it has no code page of its own.
  const russian = "\u0420\u0430\u0437\u043c\u0435\u0440";
  await importCSVBytes(translation, asciiBytes("description,default,de,ru\r\nsurvey.page1.q1.title,Size,,")
    .concat([0xd0, 0xe0, 0xe7, 0xec, 0xe5, 0xf0]).concat(asciiBytes("\r\n")));
  expect(survey.getQuestionByName("q1").locTitle.getLocaleText("ru")).toBe(russian);
  // "Width" in Polish, in Windows-1250 (0x9C and 0xE6 are "\u0153" and "\u00e6" in Windows-1252), with Excel's semicolons.
  await importCSVBytes(translation, asciiBytes("description;default;pl\r\nsurvey.page1.q2.title;Width;Wielko")
    .concat([0x9c, 0xe6]).concat(asciiBytes("\r\n")));
  expect(survey.getQuestionByName("q2").locTitle.getLocaleText("pl")).toBe("Wielko\u015b\u0107");
});
test("CSV import reads Excel's Unicode Text, UTF-16 LE with a byte order mark, #8297", async () => {
  const survey = new SurveyModel({
    elements: [{ type: "text", name: "q1", title: "Size" }]
  });
  const translation = new Translation(survey);
  translation.reset();
  const text = "description\tdefault\tde\tru\r\nsurvey.page1.q1.title\tSize\t" + csvGerman + "\t\u0420\u0430\u0437\u043c\u0435\u0440\r\n";
  let bytes = [0xff, 0xfe];
  for (let i = 0; i < text.length; i++) {
    bytes.push(text.charCodeAt(i) & 0xff, text.charCodeAt(i) >> 8);
  }
  await importCSVBytes(translation, bytes);
  const q1 = survey.getQuestionByName("q1");
  expect(q1.locTitle.getLocaleText("de")).toBe(csvGerman);
  expect(q1.locTitle.getLocaleText("ru")).toBe("\u0420\u0430\u0437\u043c\u0435\u0440");
});
