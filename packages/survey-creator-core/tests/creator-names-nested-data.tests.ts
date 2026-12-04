import { PanelModel, Question } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { PropertyGridModelTester } from "./property-grid/property-grid.base";
import { editorLocalization } from "../src/editorLocalization";

const notUniqueText = (): string => editorLocalization.getString("pe.propertyNameIsNotUnique");
const twoAddressesJson = (): any => ({
  dataNesting: "auto",
  elements: [
    { type: "panel", name: "panel1", valueName: "address", elements: [{ type: "text", name: "street" }] },
    { type: "panel", name: "panel2", valueName: "billing", elements: [{ type: "text", name: "zip" }] },
    { type: "text", name: "q1" }
  ]
});
function createCreator(json: any): CreatorTester {
  const creator = new CreatorTester();
  creator.JSON = json;
  return creator;
}
function renameInPropertyGrid(creator: CreatorTester, question: Question, newName: string): Array<string> {
  const nameEditor = new PropertyGridModelTester(question, creator).survey.getQuestionByName("name");
  nameEditor.value = newName;
  return nameEditor.errors.map(error => error.text);
}

describe("names stay unique across the survey's name scopes (nested data, survey-library #12233)", () => {
  test("a question added from the toolbox into another container gets a new name when an inner question has its name", () => {
    const creator = createCreator(twoAddressesJson());
    expect(creator.survey.getQuestionByName("street")).toBeFalsy();
    const panel2 = <PanelModel>creator.survey.getPanelByName("panel2");
    creator.clickToolboxItem({ type: "text", name: "street" }, panel2);
    expect(panel2.elements.map(el => el.name)).toEqual(["zip", "question1"]);
  });
  test("a question created from JSON gets a new name when an inner question has its name", () => {
    const creator = createCreator(twoAddressesJson());
    expect(creator.survey.getQuestionByName("zip")).toBeFalsy();
    expect(creator.getJSONForNewElement({ type: "text", name: "zip" }).name).toBe("question1");
    expect(creator.createNewElement({ type: "text", name: "street" }).name).toBe("question1");
  });
  test("a copy of an inner question or of its container gets new names", () => {
    const creator = createCreator(twoAddressesJson());
    const copy = <PanelModel><any>creator.copyQuestion(creator.survey.getPanelByName("panel1"));
    expect(copy.name).toBe("panel3");
    expect(copy.elements.map(el => el.name)).toEqual(["question1"]);
    // question1 is taken by the panel copy above
    const street = creator.survey.getQuestionByName("panel1.street");
    expect(creator.copyQuestion(street).name).toBe("question2");
  });
  test("renaming a question to the name of an inner question of another container shows the not-unique error", () => {
    const creator = createCreator(twoAddressesJson());
    const zip = creator.survey.getQuestionByName("panel2.zip");
    expect(renameInPropertyGrid(creator, zip, "street")).toEqual([notUniqueText()]);
    expect(renameInPropertyGrid(creator, zip, "Street ")).toEqual([notUniqueText()]);
    expect(zip.name).toBe("zip");
    const q1 = creator.survey.getQuestionByName("q1");
    expect(renameInPropertyGrid(creator, q1, "zip")).toEqual([notUniqueText()]);
    expect(q1.name).toBe("q1");
    expect(renameInPropertyGrid(creator, zip, "billingZip")).toEqual([]);
    expect(zip.name).toBe("billingZip");
  });
  test("with pages as name scopes, a question cannot take, or be added with, the name of a question on another page", () => {
    const creator = createCreator({ dataNesting: "page", pages: [
      { name: "page1", elements: [{ type: "text", name: "a" }] },
      { name: "page2", elements: [{ type: "text", name: "b" }] }
    ] });
    const b = creator.survey.getQuestionByName("page2.b");
    expect(renameInPropertyGrid(creator, b, "a")).toEqual([notUniqueText()]);
    expect(b.name).toBe("b");
    creator.clickToolboxItem({ type: "text", name: "b" }, creator.survey.pages[0]);
    expect(creator.survey.pages[0].elements.map(el => el.name)).toEqual(["a", "question1"]);
  });
});
