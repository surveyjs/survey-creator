import { Base, PanelModel, QuestionMatrixDropdownModel, Serializer, SurveyModel } from "survey-core";
import { ElementNameGenerator, IElementNameGeneratorOwner } from "../src/element-name-generator";
import { EmptySurveyCreatorOptions } from "../src/creator-settings";
import { CreatorTester } from "./creator-tester";

interface IGeneratorTester {
  generator: ElementNameGenerator;
  survey: SurveyModel;
  // The names onGenerateNewName received, in order.
  events: Array<string>;
  create: (json: any) => any;
}
// A plain survey and a small owner.
const createGenerator = (json: any, onGenerate?: (options: { element: Base, name: string }) => void): IGeneratorTester => {
  const survey = new SurveyModel(json);
  const events: Array<string> = [];
  const owner: IElementNameGeneratorOwner = {
    survey: survey,
    creatorOptions: new EmptySurveyCreatorOptions(),
    fireGenerateNewName: (options: { element: Base, name: string }) => {
      events.push(options.name);
      if (!!onGenerate) onGenerate(options);
    },
    createSurvey: (json: any, reason: string, callback: (survey: SurveyModel) => void) => {
      const res = new SurveyModel(json);
      callback(res);
      return res;
    }
  };
  const generator = new ElementNameGenerator(owner);
  // createNewElement without the creator's load options.
  const create = (json: any): any => {
    const el = Serializer.createClass(json.type);
    el.fromJSON(json);
    if (generator.needsNewName(json, el)) {
      generator.setNewNames(el);
    }
    return el;
  };
  return { generator, survey, events, create };
};
const allNames = (survey: SurveyModel): Array<string> =>
  survey.getAllQuestions(false, true).map(q => q.name).concat(survey.getAllPanels().map(p => "panel:" + p.name));

describe("ElementNameGenerator", () => {
  test("generateUniqueName: trimmed and case-insensitive, against pages, panels and questions", () => {
    const { generator, survey } = createGenerator({
      pages: [{ name: "page1", elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }, { type: "panel", name: "panel1" }] }]
    });
    const q2 = survey.getQuestionByName("q2");
    expect(generator.generateUniqueName(q2, "q1", null)).toBe("q2");
    expect(generator.generateUniqueName(q2, "Q1", null)).toBe("Q2");
    // The check trims the name, the new name keeps the spaces.
    expect(generator.generateUniqueName(q2, " q1 ", null)).toBe(" q1 1");
    expect(generator.generateUniqueName(q2, "panel1", null)).toBe("panel2");
    expect(generator.generateUniqueName(q2, "page1", null)).toBe("page2");
    expect(generator.generateUniqueName(q2, "Q2", null)).toBe("Q2");
    expect(generator.generateUniqueName(q2, "newName", null)).toBe("newName");
  });
  test("generateUniqueName: onGenerateNewName changes the name, or returns a taken one", () => {
    const changed = createGenerator({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "taken" }] },
      options => { if (options.name === "question1") options.name = "my1"; });
    expect(changed.generator.generateUniqueName(new Base(), "question1", null)).toBe("my1");
    expect(changed.events).toEqual(["question1"]);

    const taken = createGenerator({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "taken" }] },
      options => { if (options.name === "question1") options.name = "taken"; });
    expect(taken.generator.generateUniqueName(new Base(), "question1", null)).toBe("taken1");
    expect(taken.events).toEqual(["question1", "taken1"]);
  });
  test("generateUniqueName: onGenerateNewName returns names that loop", () => {
    let calls = 0;
    const { generator, events } = createGenerator({ elements: [{ type: "text", name: "a" }, { type: "text", name: "b" }] },
      options => { calls++; options.name = calls % 2 ? "a" : "b"; });
    expect(generator.generateUniqueName(new Base(), "question1", null)).toBe("a1");
    expect(events).toEqual(["question1", "a1", "b1"]);
  });
  test("isNameUniqueInArray: a column against its own matrix only", () => {
    const { generator, survey } = createGenerator({
      elements: [
        { type: "matrixdropdown", name: "m1", columns: [{ name: "col1" }, { name: "col2" }] },
        { type: "matrixdropdown", name: "m2", columns: [{ name: "colX" }] },
        { type: "text", name: "q1" }
      ]
    });
    const m1 = <QuestionMatrixDropdownModel>survey.getQuestionByName("m1");
    const m2 = <QuestionMatrixDropdownModel>survey.getQuestionByName("m2");
    const col = m2.columns[0];
    expect(generator.isNameUniqueInArray(m2.columns, col, "col1")).toBe(true);
    expect(generator.isNameUniqueInArray(m2.columns, col, " COLX ")).toBe(true);
    expect(generator.isNameUniqueInArray(m2.columns, col, "q1")).toBe(true);
    expect(generator.isNameUniqueInArray(m1.columns, m1.columns[0], " Col2 ")).toBe(false);
    expect(generator.isNameUniqueInArray(undefined, col, "col1")).toBe(true);
  });
  test("needsNewName: exact case, a page against pages, a panel against panels, a question against questions", () => {
    const { generator } = createGenerator({
      pages: [{ name: "Page1", elements: [{ type: "text", name: "Question1" }, { type: "panel", name: "panel1" }] }]
    });
    const check = (json: any): boolean => {
      const el = Serializer.createClass(json.type);
      el.fromJSON(json);
      return generator.needsNewName(json, el);
    };
    expect(check({ type: "text" })).toBe(true);
    expect(check({ type: "text", name: "Question1" })).toBe(true);
    expect(check({ type: "text", name: "question1" })).toBe(false);
    expect(check({ type: "text", name: "panel1" })).toBe(false);
    expect(check({ type: "panel", name: "panel1" })).toBe(true);
    expect(check({ type: "panel", name: "Question1" })).toBe(false);
    expect(check({ type: "page", name: "Page1" })).toBe(true);
    expect(check({ type: "page", name: "page1" })).toBe(false);
  });
  test("setNewNames: renames the element and everything in it, with the expressions and value names inside", () => {
    const { create, events } = createGenerator({
      elements: [{ type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" }] }]
    });
    const panel = create({
      type: "panel", name: "panel1", elements: [
        { type: "text", name: "q1" },
        { type: "text", name: "q2", visibleIf: "{q1} = 1" },
        { type: "text", name: "q3", valueName: "q1" }
      ]
    });
    expect(panel.name).toBe("panel2");
    expect(panel.elements.map(el => [el.name, el.visibleIf, el.valueName])).toEqual([
      ["question1", undefined, ""], ["question2", "{question1} = 1", ""], ["question3", undefined, "question1"]
    ]);
    expect(events).toEqual([]);
  });
  test("setNewNames: a panel with a free name keeps the taken names inside it", () => {
    const { create } = createGenerator({ elements: [{ type: "text", name: "q1" }] });
    const panel = create({ type: "panel", name: "panelX", elements: [{ type: "text", name: "q1" }, { type: "text", name: "zz", visibleIf: "{q1} = 1" }] });
    expect(panel.elements.map(el => [el.name, el.visibleIf])).toEqual([["q1", undefined], ["zz", "{q1} = 1"]]);
  });
  test("setNewNames: a page renames its questions; nested template elements keep their names", () => {
    const { create } = createGenerator({ pages: [{ name: "page1", elements: [{ type: "text", name: "question1" }] }] });
    const page = create({
      type: "page", name: "page1", elements: [
        { type: "text", name: "a" },
        { type: "paneldynamic", name: "pd", templateElements: [{ type: "text", name: "inner" }] }
      ]
    });
    expect(page.name).toBe("page2");
    expect(page.elements.map(el => el.name)).toEqual(["question2", "question3"]);
    expect(page.elements[1].templateElements.map(el => el.name)).toEqual(["inner"]);
  });
  test("getAllQuestions / getAllPanels read the elements setNewNames renamed last", () => {
    let inside: Array<string> = [];
    const { generator } = createGenerator({ elements: [{ type: "text", name: "q1" }] });
    const panel = new PanelModel("p");
    panel.addNewQuestion("text", "a");
    panel.addNewQuestion("text", "b");
    const privateGenerator: any = generator;
    const getNewQuestionName = privateGenerator.getNewQuestionName.bind(generator);
    privateGenerator.getNewQuestionName = () => {
      inside = generator.getAllQuestions().map(q => q.name);
      return getNewQuestionName();
    };
    generator.setNewNames(panel);
    // Read for "b": a renamed question comes twice, inside its new panel and as a new question.
    expect(inside).toEqual(["q1", "question1", "b", "question1"]);
    expect(generator.getAllQuestions(false).map(q => q.name)).toEqual(["q1"]);
    expect(generator.getAllPanels().map(q => q.name)).toEqual(["panel1"]);
  });
  test("updateAddingSurvey: exact case; renames expressions in the added survey", () => {
    const { generator, survey } = createGenerator({
      pages: [{ name: "page1", elements: [{ type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" }] }] }],
      calculatedValues: [{ name: "var1", expression: "1" }]
    });
    const adding = new SurveyModel({
      pages: [{
        name: "page1", elements: [
          { type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1 and {var1} = 1" }] },
          { type: "text", name: "Q1" }
        ]
      }],
      calculatedValues: [{ name: "var1", expression: "{q1}" }]
    });
    generator.updateAddingSurvey(adding);
    expect(adding.pages.map(p => p.name)).toEqual(["page2"]);
    expect(allNames(adding)).toEqual(["question1", "q2", "Q1", "panel:panel2"]);
    expect(adding.getQuestionByName("q2").visibleIf).toBe("{question1} = 1 and {var2} = 1");
    expect(adding.calculatedValues.map(cv => [cv.name, cv.expression])).toEqual([["var2", "{question1}"]]);
    // The designer survey is not changed: updateAddingArrays on the creator copies the calculated values.
    expect(allNames(survey)).toEqual(["q1", "panel:panel1"]);
    expect(survey.calculatedValues).toHaveLength(1);
  });
});

describe("ElementNameGenerator through the creator", () => {
  const cases = [
    { existing: { type: "text", name: "question1" }, toolbox: ["question1", "question2"], created: "question2" },
    { existing: { type: "text", name: "Question1" }, toolbox: ["Question1", "question2"], created: "question1" },
    { existing: { type: "panel", name: "question1" }, toolbox: ["question2", "panel:question1"], created: "question1" }
  ];
  cases.forEach(item => {
    test("a new question when " + JSON.stringify(item.existing) + " exists", () => {
      let creator = new CreatorTester();
      creator.JSON = { elements: [item.existing] };
      creator.clickToolboxItem({ type: "text" });
      expect(allNames(creator.survey)).toEqual(item.toolbox);

      creator = new CreatorTester();
      creator.JSON = { elements: [item.existing] };
      expect(creator.survey.pages[0].addNewQuestion("text", "question1").name).toBe("question2");

      creator = new CreatorTester();
      creator.JSON = { elements: [item.existing] };
      const el: any = creator.createNewElement({ type: "text", name: "question1" });
      expect(el.name).toBe(item.created);
      creator.survey.pages[0].addElement(el);
      expect(el.name).toBe("question2");
    });
  });
  test("a pasted panel: new names inside, an expression and a valueName follow them", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [{
        type: "panel", name: "panel1", elements: [
          { type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1" }, { type: "text", name: "q3", valueName: "q1" }
        ]
      }]
    };
    const copy: any = creator.copyElement(creator.survey.getPanelByName("panel1"));
    expect(copy.name).toBe("panel2");
    expect(copy.elements.map(el => [el.name, el.visibleIf, el.valueName])).toEqual([
      ["question1", undefined, ""], ["question2", "{question1} = 1", ""], ["question3", undefined, "question1"]
    ]);
  });
  test("addCollectionItemsJson: a page, a panel, a question and a calculated value whose names exist", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      pages: [{ name: "page1", elements: [{ type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" }] }] }],
      calculatedValues: [{ name: "var1", expression: "1" }]
    };
    creator.addCollectionItemsJson({
      pages: [{
        name: "page1", elements: [
          { type: "panel", name: "panel1", elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2", visibleIf: "{q1} = 1 and {var1} = 1" }] },
          { type: "text", name: "Q1" }
        ]
      }],
      calculatedValues: [{ name: "var1", expression: "{q1}" }]
    });
    const survey = creator.survey;
    expect(survey.pages.map(p => p.name)).toEqual(["page1", "page2"]);
    expect(allNames(survey)).toEqual(["q1", "question1", "q2", "Q1", "panel:panel1", "panel:panel2"]);
    expect(survey.getQuestionByName("q2").visibleIf).toBe("{question1} = 1 and {var2} = 1");
    expect(survey.calculatedValues.map(cv => [cv.name, cv.expression])).toEqual([["var1", "1"], ["var2", "{question1}"]]);
  });
  test("a rename typed in the property grid: pe.propertyNameIsNotUnique or not", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }, { type: "panel", name: "panel1" }] };
    const q2 = creator.survey.getQuestionByName("q2");
    const error = creator.getLocString("pe.propertyNameIsNotUnique");
    const check = (obj: Base, value: string): string => creator.onGetErrorTextOnValidationCallback("name", obj, value);
    expect(check(q2, "q1")).toBe(error);
    expect(check(q2, "Q1")).toBe(error);
    expect(check(q2, " q1 ")).toBe(error);
    expect(check(q2, "panel1")).toBe(error);
    expect(check(q2, "page1")).toBe(error);
    expect(check(creator.survey.pages[0], "q1")).toBe(error);
    expect(check(q2, "Q2")).toBe("");
    expect(check(q2, "newName")).toBe("");
  });
  test("a rename typed in the property grid: onGenerateNewName that changes the name makes it an error", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }] };
    creator.onGenerateNewName.add((sender, options) => {
      expect(sender).toBe(creator);
      if (options.name === "abc") options.name = "abd";
    });
    const q2 = creator.survey.getQuestionByName("q2");
    expect(creator.onGetErrorTextOnValidationCallback("name", q2, "abc")).toBe(creator.getLocString("pe.propertyNameIsNotUnique"));
    expect(creator.onGetErrorTextOnValidationCallback("name", q2, "xyz")).toBe("");
  });
  test("a column renamed: its own matrix only", () => {
    const creator = new CreatorTester();
    creator.JSON = {
      elements: [
        { type: "matrixdropdown", name: "m1", columns: [{ name: "col1" }, { name: "col2" }] },
        { type: "matrixdropdown", name: "m2", columns: [{ name: "colX" }] },
        { type: "text", name: "q1" }
      ]
    };
    const m1 = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("m1");
    const m2 = <QuestionMatrixDropdownModel>creator.survey.getQuestionByName("m2");
    const check = (obj: Base, value: string): string => creator.onGetErrorTextOnValidationCallback("name", obj, value);
    expect(check(m2.columns[0], "col1")).toBe("");
    expect(check(m2.columns[0], "q1")).toBe("");
    expect(check(m2.columns[0], " colx ")).toBe("");
    expect(check(m1.columns[0], "Col2")).toBe(creator.getLocString("pe.propertyNameIsNotUnique"));
  });
  test("onGenerateNewName: changes the name, returns a taken name, returns names that loop", () => {
    let creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "taken" }] };
    creator.onGenerateNewName.add((sender, options) => { if (options.name === "question1") options.name = "my1"; });
    expect(creator.survey.pages[0].addNewQuestion("text").name).toBe("my1");

    creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "taken" }] };
    creator.onGenerateNewName.add((sender, options) => { if (options.name === "question1") options.name = "taken"; });
    expect(creator.survey.pages[0].addNewQuestion("text").name).toBe("taken1");

    creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "a" }, { type: "text", name: "b" }] };
    const names: Array<string> = [];
    creator.onGenerateNewName.add((sender, options) => { names.push(options.name); options.name = names.length % 2 ? "a" : "b"; });
    expect(creator.survey.pages[0].addNewQuestion("text").name).toBe("a1");
    expect(names).toEqual(["question1", "a1", "b1"]);
  });
  test("onGenerateNewName: createNewElement does not fire it, adding the element does", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "question1" }] };
    const names: Array<string> = [];
    creator.onGenerateNewName.add((sender, options) => { names.push(options.name); });
    const el: any = creator.createNewElement({ type: "text", name: "question1" });
    expect(el.name).toBe("question2");
    expect(names).toEqual([]);
    creator.survey.pages[0].addElement(el);
    expect(names).toEqual(["question2"]);
  });
  test("a new page: addPage and createNewElement", () => {
    const creator = new CreatorTester();
    creator.JSON = { pages: [{ name: "Page1", elements: [{ type: "text", name: "page2" }] }] };
    creator.addPage();
    expect(creator.survey.pages.map(p => p.name)).toEqual(["Page1", "page1"]);
    // survey.getPageByName compares the exact case.
    let page: any = creator.createNewElement({ type: "page", name: "PAGE1", elements: [{ type: "text", name: "page2" }] });
    expect([page.name, page.elements.map(el => el.name)]).toEqual(["PAGE1", ["page2"]]);
    page = creator.createNewElement({ type: "page", name: "Page1", elements: [{ type: "text", name: "page2" }] });
    expect([page.name, page.elements.map(el => el.name)]).toEqual(["page2", ["question1"]]);
  });
  test("setNewNames rewrites expressions in a survey created with the reason updateNewElementExpressions", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }] };
    const reasons: Array<string> = [];
    creator.onSurveyInstanceCreated.add((sender, options) => { reasons.push(options.reason); });
    creator.createNewElement({ type: "panel", elements: [{ type: "text", name: "a" }, { type: "text", name: "b", visibleIf: "{a} = 1" }] });
    expect(reasons).toEqual(["updateNewElementExpressions"]);
  });
});
