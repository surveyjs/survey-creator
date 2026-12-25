import { ChoiceItem, QuestionCheckboxModel, Serializer, SurveyModel } from "survey-core";
import { TranslationGroup } from "../../src/components/tabs/translation-base";
import { TranslationCopiesMap } from "../../src/components/tabs/translation-copies-map";
import { getTranslationElementByKey, getTranslationElementKey, isTranslationElement } from "../../src/components/tabs/translation-tree-walk";
import "survey-core/survey.i18n";

const surveyJSON = {
  pages: [
    {
      name: "page1",
      elements: [
        { type: "text", name: "q1", title: { default: "Question 1", de: "Frage 1" } },
        {
          type: "checkbox", name: "q2", title: "Question 2",
          choices: [{ value: "item1", text: { default: "Item 1", de: "Punkt 1" } }, "item2"]
        }
      ]
    }
  ]
};

// The survey takes ownership of the loaded JSON object, so pass a copy to keep the copies independent.
function createSurvey(): SurveyModel {
  return new SurveyModel(JSON.parse(JSON.stringify(surveyJSON)));
}
function createRoot(survey: SurveyModel): TranslationGroup {
  const root = new TranslationGroup("survey", survey, null);
  root.setAsRoot();
  root.reset();
  return root;
}
function createMap(real: SurveyModel, editableCopy: SurveyModel, copy?: SurveyModel): TranslationCopiesMap {
  const res = new TranslationCopiesMap();
  res.build(createRoot(real), editableCopy, copy);
  return res;
}
function getChoiceLocText(survey: SurveyModel): any {
  return (<QuestionCheckboxModel>survey.getQuestionByName("q2")).choices[0].locText;
}

test("build pairs the survey strings with their copies, the editable copy in both directions", () => {
  const real = createSurvey();
  const target = createSurvey();
  const source = createSurvey();
  const map = createMap(real, target, source);
  const realTitle = real.getQuestionByName("q1").locTitle;
  // The editable copy comes first, in the order the roots are passed.
  expect(map.getCopies(realTitle)).toEqual([target.getQuestionByName("q1").locTitle, source.getQuestionByName("q1").locTitle]);
  expect(map.getEditableCopy(realTitle)).toBe(target.getQuestionByName("q1").locTitle);
  expect(map.getItemByEditableCopy(target.getQuestionByName("q1").locTitle).locString).toBe(realTitle);
  // Only the editable copy is mapped back to the survey - nothing is forwarded from the other ones.
  expect(map.getItemByEditableCopy(source.getQuestionByName("q1").locTitle)).toBeFalsy();
});

test("build covers the strings of unnamed objects - a choice text", () => {
  const real = createSurvey();
  const target = createSurvey();
  const map = createMap(real, target);
  const realChoice = getChoiceLocText(real);
  expect(map.getEditableCopy(realChoice)).toBe(getChoiceLocText(target));
  expect(map.getItemByEditableCopy(getChoiceLocText(target)).locString).toBe(realChoice);
});

test("mirrorIntoCopies pushes every locale of the survey string into the copies", () => {
  const real = createSurvey();
  const target = createSurvey();
  const source = createSurvey();
  const map = createMap(real, target, source);
  const realTitle = real.getQuestionByName("q1").locTitle;
  realTitle.setLocaleText("de", "Frage 1 neu");
  realTitle.setLocaleText("fr", "Question 1 fr");
  expect(map.mirrorIntoCopies(realTitle)).toBeTruthy();
  [target, source].forEach(survey => {
    const copy = survey.getQuestionByName("q1").locTitle;
    expect(copy.getLocaleText("")).toBe("Question 1");
    expect(copy.getLocaleText("de")).toBe("Frage 1 neu");
    expect(copy.getLocaleText("fr")).toBe("Question 1 fr");
  });
  // A locale dropped in the survey is dropped in the copies - the whole JSON is mirrored.
  realTitle.setLocaleText("de", "");
  map.mirrorIntoCopies(realTitle);
  expect(target.getQuestionByName("q1").locTitle.getLocaleText("de")).toBeFalsy();
});

test("a string the copies have no counterpart for stays unmapped - the drift check", () => {
  const real = createSurvey();
  const target = createSurvey();
  target.getPageByName("page1").removeElement(target.getQuestionByName("q2"));
  const map = createMap(real, target);
  expect(map.hasReal(real.getQuestionByName("q1").locTitle)).toBeTruthy();
  const q2Title = real.getQuestionByName("q2").locTitle;
  expect(map.hasReal(q2Title)).toBeFalsy();
  expect(map.getCopies(q2Title)).toBeFalsy();
  expect(map.mirrorIntoCopies(q2Title)).toBeFalsy();
  expect(map.hasReal(undefined)).toBeFalsy();
  expect(map.getItemByEditableCopy(undefined)).toBeFalsy();
});

test("build replaces the previous mapping and clear drops it", () => {
  const real = createSurvey();
  const map = createMap(real, createSurvey());
  const realTitle = real.getQuestionByName("q1").locTitle;
  const target = createSurvey();
  map.build(createRoot(real), target);
  expect(map.getCopies(realTitle)).toEqual([target.getQuestionByName("q1").locTitle]);
  map.clear();
  expect(map.hasReal(realTitle)).toBeFalsy();
  expect(map.getItemByEditableCopy(target.getQuestionByName("q1").locTitle)).toBeFalsy();
});

test("build pairs the cell texts of a single matrix, by row and column", () => {
  const json = {
    elements: [{
      type: "matrix", name: "m1", columns: ["c1", "c2"], rows: ["r1"],
      cells: { default: { c1: "def c1" }, r1: { c2: { default: "r1 c2", de: "Z1 S2" } } }
    }]
  };
  const real = new SurveyModel(JSON.parse(JSON.stringify(json)));
  const target = new SurveyModel(JSON.parse(JSON.stringify(json)));
  const map = createMap(real, target);
  const getCell = (survey: SurveyModel, row: string, colIndex: number): any => {
    const matrix = <any>survey.getQuestionByName("m1");
    return matrix.cells.getCellDisplayLocText(row, matrix.columns[colIndex]);
  };
  const realCell = getCell(real, "r1", 1);
  expect(realCell.getLocaleText("de")).toBe("Z1 S2");
  expect(map.getEditableCopy(realCell)).toBe(getCell(target, "r1", 1));
  expect(map.getItemByEditableCopy(getCell(target, "r1", 1)).locString).toBe(realCell);
});

test("build pairs a named element by its name when the arrays do not line up", () => {
  const real = createSurvey();
  const target = createSurvey();
  // The copy lists the questions in another order: q2 first.
  const page = target.getPageByName("page1");
  const q2 = target.getQuestionByName("q2");
  page.removeElement(q2);
  page.addElement(q2, 0);
  const map = createMap(real, target);
  expect(map.getEditableCopy(real.getQuestionByName("q1").locTitle)).toBe(target.getQuestionByName("q1").locTitle);
  expect(map.getEditableCopy(real.getQuestionByName("q2").locTitle)).toBe(target.getQuestionByName("q2").locTitle);
  expect(map.getEditableCopy(getChoiceLocText(real))).toBe(getChoiceLocText(target));
});

test("build pairs the strings of a page-scoped tree with the copy's page", () => {
  const real = createSurvey();
  const target = createSurvey();
  const root = new TranslationGroup("page1", real.getPageByName("page1"), null);
  root.setAsRoot();
  const map = new TranslationCopiesMap();
  map.build(root, target);
  expect(map.getEditableCopy(real.getQuestionByName("q1").locTitle)).toBe(target.getQuestionByName("q1").locTitle);
});

test("build reads only the strings of a choice: no choice panel is created in the survey or the copies", () => {
  const real = createSurvey();
  const target = createSurvey();
  const map = createMap(real, target);
  expect(map.getEditableCopy(getChoiceLocText(real))).toBe(getChoiceLocText(target));
  [real, target].forEach(survey => {
    (<QuestionCheckboxModel>survey.getQuestionByName("q2")).choices.forEach((choice: ChoiceItem) => {
      // isPanelCreated, not panel: the panel getter creates the panel this test checks is never created.
      expect(choice.isPanelCreated).toBe(false);
    });
  });
});

// The copies map must pair exactly the strings the translation tree lists: a string the tree has and
// the map misses cannot be edited or mirrored in the panes. The survey covers every branch of the
// tree walk - panels, a dynamic panel, choices (one with visibleIf, one with elements: a question
// and a panel with a question), a matrix with columns and per-column choices, single-matrix cells,
// validators, completedHtmlOnCondition, a custom localizable property and a custom item-value property.
const paritySurveyJSON = {
  title: "Survey title",
  completedHtmlOnCondition: [{ expression: "{q2} = 1", html: "Done 1" }],
  pages: [
    {
      name: "page1", title: "Page 1",
      elements: [
        {
          type: "panel", name: "panel1", title: "Panel 1",
          elements: [{
            type: "radiogroup", name: "q1", title: "Question 1", parityText: "Custom q1",
            choices: [
              { value: "a", text: "A", visibleIf: "{q2} = 1", parityItemText: "Custom a" },
              {
                value: "b",
                elements: [
                  { type: "text", name: "cq1", title: "Choice question" },
                  { type: "panel", name: "cp1", title: "Choice panel", elements: [{ type: "text", name: "cq2", description: "Choice deep" }] }
                ]
              }
            ]
          }]
        },
        {
          type: "paneldynamic", name: "dp1", title: "Dynamic", templateTitle: "Template title",
          templateElements: [{ type: "text", name: "dq1", title: "Inner", placeholder: "Type here" }]
        },
        {
          type: "matrixdropdown", name: "md1", title: "Matrix dropdown",
          columns: [
            { name: "col1", title: "Column 1", cellType: "dropdown", choices: [{ value: 1, text: "One" }] },
            { name: "col2", title: "Column 2", cellType: "text" }
          ],
          rows: [{ value: "r1", text: "Row 1" }]
        },
        {
          type: "matrix", name: "m1", columns: ["c1", "c2"], rows: ["r1"],
          cells: { default: { c1: "def c1" }, r1: { c2: "r1 c2" } }
        }
      ]
    },
    { name: "page2", elements: [{ type: "text", name: "q2", validators: [{ type: "numeric", text: "Numbers only" }] }] }
  ]
};
function withParityProperties(func: () => void): void {
  Serializer.addProperty("question", { name: "parityText", isLocalizable: true });
  Serializer.addProperty("itemvalue", { name: "parityItemText", isLocalizable: true });
  try {
    func();
  } finally {
    Serializer.removeProperty("question", "parityText");
    Serializer.removeProperty("itemvalue", "parityItemText");
  }
}
// Every tree string is paired, each with the same string of the same object in the copy. Returns
// the tree's strings.
function expectMapPairsTree(real: SurveyModel, copy: SurveyModel): Array<any> {
  const root = createRoot(real);
  const map = new TranslationCopiesMap();
  map.build(root, copy);
  const treeStrings = root.allLocItems.map(item => item.locString);
  const unpaired = root.allLocItems.filter(item => !map.hasReal(item.locString)).map(item => item.name);
  expect(unpaired).toEqual([]);
  // Each tree string has a copy of its own: no two of them share one.
  expect(map.getEditableCopies().length).toBe(treeStrings.length);
  const describe = (locStr: any): string => {
    const owner = locStr.owner;
    const ownerType = !!owner && typeof owner.getType === "function" ? owner.getType() : "";
    const ownerId = !!owner ? (owner.name !== undefined ? owner.name : owner.value) : "";
    return ownerType + "|" + ownerId + "|" + locStr.name + "|" + JSON.stringify(locStr.getJson());
  };
  treeStrings.forEach(locStr => {
    const copyLocStr = map.getEditableCopy(locStr);
    expect(copyLocStr).not.toBe(locStr);
    expect(describe(copyLocStr)).toBe(describe(locStr));
  });
  return treeStrings;
}
function createParitySurvey(): SurveyModel {
  return new SurveyModel(JSON.parse(JSON.stringify(paritySurveyJSON)));
}

test("parity: the copies map pairs every string of the translation tree, each with the same string of the copy", () => {
  withParityProperties(() => {
    const real = createParitySurvey();
    const treeStrings = expectMapPairsTree(real, createParitySurvey());
    // The survey reaches every branch of the walk.
    const q1 = <QuestionCheckboxModel>real.getQuestionByName("q1");
    const md1 = <any>real.getQuestionByName("md1");
    const m1 = <any>real.getQuestionByName("m1");
    const dp1 = <any>real.getQuestionByName("dp1");
    const expected = [
      real.locTitle, real.completedHtmlOnCondition[0].locHtml,
      real.getPageByName("page1").locTitle, real.getPanelByName("panel1").locTitle,
      q1.locTitle, (<any>q1).locParityText, q1.choices[0].locText, (<any>q1.choices[0]).locParityItemText,
      real.getQuestionByName("cq1").locTitle, real.getQuestionByName("cq2").parent.locTitle,
      real.getQuestionByName("cq2").locTitle, real.getQuestionByName("cq2").locDescription,
      dp1.locTemplateTitle, dp1.template.getQuestionByName("dq1").locTitle, dp1.template.getQuestionByName("dq1").locPlaceholder,
      md1.columns[0].locTitle, md1.columns[0].choices[0].locText, md1.rows[0].locText,
      m1.cells.getCellDisplayLocText("default", m1.columns[0]), m1.cells.getCellDisplayLocText("r1", m1.columns[1]),
      real.getQuestionByName("q2").validators[0].locText
    ];
    expected.forEach((locStr, index) => {
      expect(treeStrings.indexOf(locStr), "tree string #" + index).toBeGreaterThan(-1);
    });
  });
});

test("build pairs a string nested in a choice with the same string of the copy's choice, and creates no other choice panel", () => {
  const real = createParitySurvey();
  const copy = createParitySurvey();
  const map = new TranslationCopiesMap();
  map.build(createRoot(real), copy);
  const realCq2 = real.getQuestionByName("cq2");
  const copyCq2 = copy.getQuestionByName("cq2");
  expect(map.getEditableCopy(real.getQuestionByName("cq1").locTitle)).toBe(copy.getQuestionByName("cq1").locTitle);
  expect(map.getEditableCopy((<any>realCq2.parent).locTitle)).toBe((<any>copyCq2.parent).locTitle);
  expect(map.getEditableCopy(realCq2.locDescription)).toBe(copyCq2.locDescription);
  [real, copy].forEach(survey => {
    const q1 = <QuestionCheckboxModel>survey.getQuestionByName("q1");
    expect(q1.choices[0].isPanelCreated).toBe(false);
    expect(q1.choices[1].isPanelCreated).toBe(true);
  });
});
// A choice of the copy whose elements are in another order: a named element is paired by its name.
test("build pairs a nested element by its name when the copy's choice lists the elements in another order", () => {
  const real = createParitySurvey();
  const copy = createParitySurvey();
  const copyPanel = (<QuestionCheckboxModel>copy.getQuestionByName("q1")).choices[1].createdPanel;
  const cq1 = copy.getQuestionByName("cq1");
  copyPanel.removeElement(cq1);
  copyPanel.addElement(cq1);
  const map = new TranslationCopiesMap();
  map.build(createRoot(real), copy);
  expect(map.getEditableCopy(real.getQuestionByName("cq1").locTitle)).toBe(cq1.locTitle);
  expect(map.getEditableCopy(real.getQuestionByName("cq2").locDescription)).toBe(copy.getQuestionByName("cq2").locDescription);
});

// The tree lists an item value's text whatever the flags of the "text" property, so the map pairs it
// as well (an item without a text is shown by its value).
test("parity: an item value's text is paired when the text property is read-only or hidden", () => {
  withParityProperties(() => {
    const textProp = Serializer.findProperty("itemvalue", "text");
    const flags = { readOnly: textProp.readOnly, visible: textProp.visible };
    [{ readOnly: true, visible: true }, { readOnly: false, visible: false }].forEach(state => {
      textProp.readOnly = state.readOnly;
      textProp.visible = state.visible;
      try {
        const real = createParitySurvey();
        const treeStrings = expectMapPairsTree(real, createParitySurvey());
        const q1 = <QuestionCheckboxModel>real.getQuestionByName("q1");
        const md1 = <any>real.getQuestionByName("md1");
        [q1.choices[0].locText, q1.choices[1].locText, md1.columns[0].choices[0].locText, md1.rows[0].locText].forEach((locStr, index) => {
          expect(treeStrings.indexOf(locStr), JSON.stringify(state) + " item text #" + index).toBeGreaterThan(-1);
        });
      } finally {
        textProp.readOnly = flags.readOnly;
        textProp.visible = flags.visible;
      }
    });
  });
});

test("element keys: the survey, a page, a panel and a question resolve back by name; other objects have none", () => {
  const json = {
    pages: [{ name: "p1", elements: [{ type: "panel", name: "pn1", elements: [{ type: "checkbox", name: "q1", choices: ["a"], validators: [{ type: "answercount" }] }] }] }]
  };
  const survey = new SurveyModel(JSON.parse(JSON.stringify(json)));
  const copy = new SurveyModel(JSON.parse(JSON.stringify(json)));
  const q1 = <QuestionCheckboxModel>survey.getQuestionByName("q1");
  const elements: Array<any> = [survey, survey.getPageByName("p1"), survey.getPanelByName("pn1"), q1];
  expect(elements.map(el => getTranslationElementKey(el))).toEqual(["survey", "page:p1", "panel:pn1", "question:q1"]);
  expect(elements.map(el => isTranslationElement(el))).toEqual([false, true, true, true]);
  elements.forEach(el => expect(getTranslationElementByKey(survey, getTranslationElementKey(el))).toBe(el));
  // A copy resolves the same key to its own element - the panes and the equalizer pair by key.
  expect(getTranslationElementByKey(copy, getTranslationElementKey(q1))).toBe(copy.getQuestionByName("q1"));
  [q1.choices[0], q1.validators[0], undefined].forEach(obj => {
    expect(getTranslationElementKey(obj)).toBeUndefined();
    expect(isTranslationElement(obj)).toBe(false);
  });
});
