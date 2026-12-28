import { SurveyModel } from "survey-core";
import "../../../src/components/tabs/theme-custom-questions/index";

export { QuestionSpinEditorModel } from "../../../src/custom-questions/question-spin-editor";
export { QuestionColorModel } from "../../../src/custom-questions/question-color";

test("font: a family outside the list stays when another font field changes", () => {
  const survey = new SurveyModel({
    checkErrorsMode: "onValueChanging",
    elements: [{ type: "font", name: "font" }]
  });
  survey.data = { font: { family: "Roboto", size: 16 } };
  const question = survey.getAllQuestions()[0];
  const family = question.contentPanel.getQuestionByName("family");
  expect(family.value).toBe("Roboto");

  question.contentPanel.getQuestionByName("size").value = 20;
  expect(family.value).toBe("Roboto");
  expect(survey.data).toStrictEqual({ font: { family: "Roboto", size: 20 } });

  family.value = "Courier New";
  expect(family.value).toBe("Courier New");
  expect(survey.data).toStrictEqual({ font: { family: "Courier New", size: 20 } });
});
