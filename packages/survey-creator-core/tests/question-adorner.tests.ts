import { QuestionAdornerViewModel } from "../src/components/question";
import { Action, ComponentCollection, PopupDropdownViewModel, QuestionMatrixDropdownModel, QuestionMatrixModel, QuestionPanelDynamicModel, QuestionRadiogroupModel, QuestionTextModel, Serializer, settings, SurveyElement, SurveyModel, settings as surveySettings } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { PageAdorner } from "../src/components/page";
import { TabDesignerPlugin } from "../src/components/tabs/designer-plugin";
import { QuestionToolboxItem } from "../src/toolbox";
import { DropIndicatorPosition } from "../src/drag-drop-enums";
import { onTestFinished, vi } from "vitest";
import { ExpressionEditorModel } from "../src/expression-editor/expression-editor";
export * from "../src/localization/german";

test("Collapse action updates when the adorner is re-attached after expandCollapseButtonVisibility changes", (): any => {
  const creator = new CreatorTester();
  creator.expandCollapseButtonVisibility = "never";
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  // Force the (lazily built, cached) top action container to be created while the button is off.
  adorner.topActionContainer;
  expect(adorner.getActionById("collapse")?.visible).toBeFalsy();

  // The button becomes visible and the same adorner model is reused for another element - as a
  // React component now is, because element ids are deterministic across a JSON reload.
  creator.expandCollapseButtonVisibility = "onhover";
  creator.JSON = { elements: [{ type: "text", name: "q2" }] };
  const q2 = creator.survey.getQuestionByName("q2");
  adorner.attachToUI(q2);

  expect(adorner.getActionById("collapse").visible).toBe(true);
});
test("Check required action", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const requiredAction = questionAdorner.actionContainer.getActionById("isrequired");
  expect(requiredAction.active).toBe(false);
  question.isRequired = true;
  expect(requiredAction.active).toBe(true);
  question.isRequired = false;
  expect(requiredAction.active).toBe(false);
  expect(requiredAction.title).toBe("Required");

  const requiredActionInPopup = requiredAction.innerItem;
  expect(requiredActionInPopup instanceof Action).toBeTruthy();
  expect(requiredActionInPopup.title).toBe("Mark as required");
  question.isRequired = true;
  expect(requiredActionInPopup.title).toBe("Remove the required mark");
});

test("Check question adorners popups display mode", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  let convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  let convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  expect(convertInputTypeAction.popupModel.displayMode).toBe("popup");
  expect(convertToAction.popupModel.displayMode).toBe("popup");
  creator.isTouch = true;
  questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  expect(convertInputTypeAction.popupModel.displayMode).toBe("overlay");
  expect(convertToAction.popupModel.displayMode).toBe("overlay");
});

test("Check rating question input type list", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "rating", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  let convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  const popup = convertInputTypeAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;

  expect(list.actions.map(i => i.id)).toEqual(["labels", "stars", "smileys"]);
  surveySettings.animationEnabled = true;
});

test("Check question converter with removed subitems", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)

  const ratingItem = creator.toolbox.getItemByName("rating");

  // Remove Default Subitems
  ratingItem.removeSubitem("stars");

  ratingItem.title = "Rating Scale";

  creator.JSON = {
    elements: [
      { type: "rating", name: "q1", rateType: "stars" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  let convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  expect(convertInputTypeAction.title).toBe("Stars");
  question.rateType = "smileys";
  expect(convertInputTypeAction.title).toBe("Smileys");
  question.rateType = "stars";
  expect(convertInputTypeAction.title).toBe("Stars");

  surveySettings.animationEnabled = true;
});
test("Check question converter with cleard subitems, Bug#7436", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)

  const textItem = creator.toolbox.getItemByName("text");

  // Remove Default Subitems
  textItem.clearSubitems();

  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  expect(convertInputTypeAction).toBeFalsy();

  surveySettings.animationEnabled = true;
});

test("Check question adorners icons", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  let convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  let convertInputTypeAction = questionAdorner.actionContainer.getActionById("convertInputType");
  expect(convertToAction.innerItem.iconName).toBe("icon-chevron_16x16");
  expect(convertInputTypeAction.innerItem.iconName).toBe("icon-chevron_16x16");
});

test("Check question adorners location", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  creator.onElementGetActions.add(function (editor, options) {
    if (options.element.isPage) return;
    const objToAdd = options.element;
    options.actions.unshift({
      id: "addtosharedrepo"
    });
  });

  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  expect(questionAdorner.actionContainer.getActionById("addtosharedrepo").innerItem.location).toBe("start");
  expect(questionAdorner.actionContainer.getActionById("convertTo").innerItem.location).toBe("start");
  expect(questionAdorner.actionContainer.getActionById("convertInputType").innerItem.location).toBe("start");
  expect(questionAdorner.actionContainer.getActionById("isrequired").innerItem.location).toBe("end");
  expect(questionAdorner.actionContainer.getActionById("delete").innerItem.location).toBe("end");
  expect(questionAdorner.actionContainer.getActionById("duplicate").innerItem.location).toBe("end");
});

test("Check question adorners expand-collapse - save state", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  let action = questionAdorner.topActionContainer.getActionById("collapse");
  expect(questionAdorner.collapsed).toBeFalsy();
  expect(action.iconName).toBe("icon-collapsepanel-16x16");
  action.action();
  expect(questionAdorner.collapsed).toBeTruthy();
  expect(action.iconName).toBe("icon-expandpanel-16x16");

  let questionAdorner2 = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  let action2 = questionAdorner2.topActionContainer.getActionById("collapse");
  expect(questionAdorner2.collapsed).toBeTruthy();
  action2.action();
  expect(questionAdorner2.collapsed).toBeFalsy();

  let questionAdorner3 = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  expect(questionAdorner3.collapsed).toBeFalsy();
});

test("Check question adorners expand-collapse - restore state after add", (): any => {
  const creator = new CreatorTester();
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  let pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.addNewQuestion(pageModel, null);

  let question2 = creator.survey.getQuestionByName("question1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question2,
    <any>undefined
  );

  let action = questionAdorner.topActionContainer.getActionById("collapse");
  expect(questionAdorner.collapsed).toBeFalsy();
  action.action();
  expect(questionAdorner.collapsed).toBeTruthy();

  expect(creator.survey.getAllQuestions().length).toBe(1);
  question2.delete();
  expect(creator.survey.getAllQuestions().length).toBe(0);

  pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.addNewQuestion(pageModel, null);
  questionAdorner = new QuestionAdornerViewModel(
    creator,
    question2,
    <any>undefined
  );
  expect(questionAdorner.collapsed).toBeFalsy();

  creator.JSON = {
    elements: [
      { type: "text", name: "question1" },
    ]
  };
  question2 = creator.survey.getQuestionByName("question1");
  questionAdorner = new QuestionAdornerViewModel(
    creator,
    question2,
    <any>undefined
  );

  action = questionAdorner.topActionContainer.getActionById("collapse");
  expect(questionAdorner.collapsed).toBeFalsy();
  action.action();
  expect(questionAdorner.collapsed).toBeTruthy();

  expect(creator.survey.getAllQuestions().length).toBe(1);
  question2.delete();
  expect(creator.survey.getAllQuestions().length).toBe(0);

  pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.addNewQuestion(pageModel, null);
  questionAdorner = new QuestionAdornerViewModel(
    creator,
    question2,
    <any>undefined
  );
  expect(questionAdorner.collapsed).toBeFalsy();
});
test("Check question adorners expand-collapse - onInitElementStateCallback", (): any => {
  const creator = new CreatorTester();
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  designerPlugin.designerStateManager.onInitElementStateCallback = (element: SurveyElement, state: any): void => {
    state.collapsed = element.name === "question1";
  };
  let pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.addNewQuestion(pageModel, null);

  let question1 = creator.survey.getQuestionByName("question1");
  let questionAdorner = new QuestionAdornerViewModel(
    creator,
    question1,
    <any>undefined
  );

  expect(questionAdorner.collapsed).toBeTruthy();
});

function getQuestionConverterList(creator: CreatorTester, questionName: string) {
  const question = creator.survey.getQuestionByName(questionName);
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  return list;
}

test("Check question converter no subitems", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();
  creator.toolbox.showSubitems = false;
  creator.JSON = {
    elements: [
      { type: "text", inputType: "email", name: "q1" }
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect((list.getActionById("text").items || []).length).toBe(0);

  const convertInputType = questionAdorner.actionContainer.getActionById("convertInputType");
  const popupInputType = convertInputType.popupModel;
  const popupInputTypeViewModel = new PopupDropdownViewModel(popupInputType); // need for popupModel.onShow
  popupInputType.show();
  const listInputType = popupInputType.contentComponentData.model;
  expect(listInputType.actions.every(a => !(a instanceof QuestionToolboxItem))).toBeTruthy();

  surveySettings.animationEnabled = true;
});

test("Check question converter selected item for subitems", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", inputType: "email", name: "q1" }
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("text");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("email");

  surveySettings.animationEnabled = true;
});

test("Check question converter selected item for customized subitems (types)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  //customize matrix item
  const MatrixItem = creator.toolbox.getItemByName("matrix") as QuestionToolboxItem;
  const MatrixDropdownItem = creator.toolbox.getItemByName("matrixdropdown");
  const MatrixDynamicItem = creator.toolbox.getItemByName("matrixdynamic");
  MatrixItem.title = "Matrix";
  MatrixItem.addSubitem(<any>{ name: "matrixdefault", json: { type: "matrix" }, title: "Single-Select" });
  MatrixItem.addSubitem(MatrixDropdownItem);
  MatrixItem.addSubitem(MatrixDynamicItem);
  creator.toolbox.removeItem("matrixdropdown");
  creator.toolbox.removeItem("matrixdynamic");

  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("matrix");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("matrixdropdown");

  surveySettings.animationEnabled = true;
});

test("Convert To: multi-select and dynamic matrices convert into a single-select matrix, Bug#8261", (): any => {
  surveySettings.animationEnabled = false;
  ["matrixdropdown", "matrixdynamic"].forEach(fromType => {
    const creator = new CreatorTester();
    creator.clickToolboxItem(creator.toolbox.getItemByName(fromType).json);
    const question = creator.selectedElement;
    expect(question.getType()).toBe(fromType);
    const questionAdorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
    const popup = questionAdorner.actionContainer.getActionById("convertTo").popupModel;
    new PopupDropdownViewModel(popup); // need for popupModel.onShow
    popup.show();
    const list = popup.contentComponentData.model;
    list.onItemClick(list.actions.filter(action => action.id === "matrix")[0]);

    const matrix = <QuestionMatrixModel>creator.selectedElement;
    expect(matrix.getType(), fromType).toBe("matrix");
    expect(matrix.name, fromType).toBe(question.name);
    expect(matrix.columns.map(col => col.value), fromType).toEqual(["column1", "column2", "column3"]);
    expect(matrix.columns[1].text, fromType).toBe("Column 2");
    expect(creator.survey.getAllQuestions()).toHaveLength(1);
  });
  surveySettings.animationEnabled = true;
});

test("Check question converter selected item for customized subitems (json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const booleans = creator.toolbox.getItemByName("boolean") as QuestionToolboxItem;
  booleans.addSubitem(<any>{ name: "booleandefault", json: { type: "boolean" }, title: "Slider" });
  booleans.addSubitem(<any>{ name: "boolradio", json: { type: "boolean", displayMode: "radio" }, title: "Radio" });
  booleans.addSubitem(<any>{ name: "boolcheckbox", json: { type: "boolean", displayMode: "checkbox" }, title: "Checkbox" });

  creator.JSON = {
    elements: [
      { type: "boolean", name: "q1", displayMode: "radio" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("boolean");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("boolradio");

  surveySettings.animationEnabled = true;
});

test("Check question converter selected item for single subitems (json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  const longTextItem = creator.toolbox.getItemByName("comment");
  longTextItem.addSubitem({
    name: "limitedLongText",
    title: "Limited to 280 characters",
    json: {
      type: "comment",
      maxLength: 280
    }
  });

  creator.JSON = {
    elements: [
      { type: "comment", name: "q1", maxLength: 280 },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("comment");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("limitedLongText");

  question.maxLength = 100;
  const questionAdorner2 = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction2 = questionAdorner2.actionContainer.getActionById("convertTo");
  const popup2 = convertToAction2.popupModel;
  const popupViewModel2 = new PopupDropdownViewModel(popup2); // need for popupModel.onShow
  popup2.show();
  const list2 = popup2.contentComponentData.model;
  expect(list2.selectedItem.id).toBe("comment");

  const popupSubtype2 = list2.selectedItem.popupModel;
  const popupViewModelSubtype2 = new PopupDropdownViewModel(popupSubtype2); // need for popupModel.onShow
  popupSubtype2.show();
  const listSubtype2 = popupSubtype2.contentComponentData.model;
  expect(listSubtype2.actions.length).toBe(2);
  expect(listSubtype2.selectedItem.title).toBe("Long Text");
  expect(listSubtype2.selectedItem.id).toBe("comment-default");
  expect(listSubtype2.selectedItem.component).toBeFalsy();
  expect(listSubtype2.selectedItem.iconName).toBeFalsy();
  expect(listSubtype2.selectedItem.markerIconName).toBeFalsy();
  expect(listSubtype2.selectedItem.items?.length).toBeFalsy();

  surveySettings.animationEnabled = true;
});

test("Check question converter selected item for customized rating subitems (json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const item = creator.toolbox.getItemByName("rating") as QuestionToolboxItem;
  item.clearSubitems();
  item.addSubitem(<any>{
    name: "stars-3",
    title: "3 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      rateCount: 3,
      rateMin: 0,
      rateMax: 2,
    },
  });
  item.addSubitem(<any>{
    name: "stars-5",
    title: "5 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      title: "5-stars",
      rateMin: 0,
      rateMax: 4,
    },
  });

  creator.JSON = {
    elements: [
      {
        type: "rating", name: "q1", "rateType": "stars", title: "5-stars",
        "rateMin": 0,
        "rateMax": 4,
      },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("rating");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("stars-5");

  surveySettings.animationEnabled = true;
});

test("Convert input type shows the subitem title for subitems with choices, columns or rows, Bug#8102", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();
  const agreeDisagree = [
    { value: 1, text: "Strongly disagree" },
    { value: 2, text: "Disagree" },
    { value: 3, text: "Agree" }
  ];
  const getChoices = () => agreeDisagree.map(item => ({ ...item }));
  creator.toolbox.getItemByName("radiogroup").addSubitem(<any>{
    name: "agreeDisagree", title: "Agree - Disagree",
    json: { type: "radiogroup", colCount: 3, choices: getChoices() }
  });
  creator.toolbox.getItemByName("dropdown").addSubitem(<any>{
    name: "agreeDisagree", title: "Agree - Disagree",
    json: { type: "dropdown", choices: [1, { value: 2 }, { value: 3, text: "Agree" }] }
  });
  creator.toolbox.getItemByName("matrix").addSubitem(<any>{
    name: "agreeDisagree", title: "Agree - Disagree",
    json: { type: "matrix", columns: getChoices(), rows: ["Row 1", "Row 2"] }
  });
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", colCount: 3, choices: getChoices() },
      { type: "dropdown", name: "q2", choices: [1, 2, { value: 3, text: "Agree" }] },
      { type: "matrix", name: "q3", columns: getChoices(), rows: ["Row 1", "Row 2"] },
      { type: "radiogroup", name: "q4", choices: [1, 2, 3] }
    ]
  };
  const getConvertInputTypeTitle = (name: string): string => {
    const question = creator.survey.getQuestionByName(name);
    creator.selectElement(question);
    const questionAdorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
    return questionAdorner.actionContainer.getActionById("convertInputType").title;
  };
  expect(getConvertInputTypeTitle("q1"), "radiogroup with choices").toBe("Agree - Disagree");
  expect(getConvertInputTypeTitle("q2"), "dropdown with choices").toBe("Agree - Disagree");
  expect(getConvertInputTypeTitle("q3"), "matrix with columns and rows").toBe("Agree - Disagree");
  expect(getConvertInputTypeTitle("q4"), "radiogroup with other choices").toBe("Radio Button Group");

  surveySettings.animationEnabled = true;
});

test("Check question converter - convert to 5 stars", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const item = creator.toolbox.getItemByName("rating") as QuestionToolboxItem;
  item.clearSubitems();
  item.addSubitem(<any>{
    name: "stars-3",
    title: "3 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      rateCount: 3,
      rateMin: 0,
      rateMax: 2,
    },
  });
  item.addSubitem(<any>{
    name: "stars-5",
    title: "5 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      rateMin: 0,
      rateMax: 4,
    },
  });

  creator.JSON = {
    elements: [
      {
        type: "rating", name: "q1", "rateType": "stars",
        "rateMin": 0,
        "rateMax": 2,
      },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("rating");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("stars-3");

  const toConvert = listSubtype.actions[2];
  toConvert.action();
  const questionConverted2 = creator.survey.getQuestionByName("q1");
  expect(questionConverted2.rateType).toBe("stars");
  expect(questionConverted2.rateCount).toBe(5);

  surveySettings.animationEnabled = true;
});

test("Check question converter - convert to 3 stars", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const item = creator.toolbox.getItemByName("rating") as QuestionToolboxItem;
  item.clearSubitems();
  item.addSubitem(<any>{
    name: "stars-3",
    title: "3 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      rateCount: 3,
      rateMin: 0,
      rateMax: 2,
    },
  });
  item.addSubitem(<any>{
    name: "stars-5",
    title: "5 stars Scale",
    json: {
      type: "rating",
      rateType: "stars",
      rateMin: 0,
      rateMax: 4,
    },
  });

  creator.JSON = {
    elements: [
      {
        type: "rating", name: "q1", "rateType": "stars",
        "rateCount": 4,
        "rateMax": 4,
      },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  expect(list.selectedItem.id).toBe("rating");

  const popupSubtype = list.selectedItem.popupModel;
  const popupViewModelSubtype = new PopupDropdownViewModel(popupSubtype); // need for popupModel.onShow
  popupSubtype.show();
  const listSubtype = popupSubtype.contentComponentData.model;
  expect(listSubtype.selectedItem.id).toBe("rating-default");

  const toConvert = listSubtype.actions[1];
  toConvert.action();
  const questionConverted2 = creator.survey.getQuestionByName("q1");
  expect(questionConverted2.rateType).toBe("stars");
  expect(questionConverted2.rateCount).toBe(3);

  surveySettings.animationEnabled = true;
});

test("Check question converter with subitems (json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const booleans = creator.toolbox.getItemByName("boolean") as QuestionToolboxItem;
  booleans.addSubitem(<any>{ name: "booleansegmented", json: { type: "boolean" }, title: "Slider" });
  booleans.addSubitem(<any>{ name: "boolradio", json: { type: "boolean", displayMode: "radio" }, title: "Radio" });
  booleans.addSubitem(<any>{ name: "boolcheckbox", json: { type: "boolean", displayMode: "checkbox" }, title: "Checkbox" });

  creator.JSON = {
    elements: [
      { type: "boolean", name: "q1", displayMode: "radio" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const convertToAction = questionAdorner.actionContainer.getActionById("convertTo");
  const popup = convertToAction.popupModel;
  const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
  popup.show();
  const list = popup.contentComponentData.model;
  const q1 = creator.survey.getQuestionByName("q1");
  expect(q1.displayMode).toBe("radio");
  expect(q1.renderAs).toBe("default");

  const booleanAction = list.getActionById("boolean");
  const booleanCheckAction = booleanAction.items[2];
  booleanCheckAction.action();
  const questionConverted = creator.survey.getQuestionByName("q1");
  expect(questionConverted.displayMode).toBe("checkbox");
  expect(questionConverted.renderAs).toBe("default");

  popup.show();
  const booleanCheckAction2 = booleanAction.items[0];
  booleanCheckAction2.action();
  const questionConverted2 = creator.survey.getQuestionByName("q1");
  expect(questionConverted2.displayMode).toBe("segmented");
  expect(questionConverted2.renderAs).toBe("default");

  surveySettings.animationEnabled = true;
});

test("Check question converter with subitems for input type", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const texts = creator.toolbox.getItemByName("text") as QuestionToolboxItem;
  texts.addSubitem({
    name: "postalCode",
    title: "Postal Code",
    json: {
      type: "text",
      maxLength: 7,
    }
  });

  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };

  function inputTypeList(question: SurveyElement) {
    const questionAdorner = new QuestionAdornerViewModel(
      creator,
      question,
      <any>undefined
    );
    const convertToAction = questionAdorner.actionContainer.getActionById("convertInputType");
    const popup = convertToAction.popupModel;
    const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
    popup.show();
    return popup.contentComponentData.model;
  }

  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  let list = inputTypeList(question);

  const newSubTypeAction = list.getActionById("postalCode");
  newSubTypeAction.action(newSubTypeAction);
  const questionConverted = creator.survey.getQuestionByName("q1");
  expect(questionConverted.inputType).toBe("text");
  expect(questionConverted.maxLength).toBe(7);

  list = inputTypeList(questionConverted);
  expect(list.selectedItem.id).toBe("postalCode");

  surveySettings.animationEnabled = true;
});

test("Check question converter with subitems for input type, bug #5884", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  ComponentCollection.Instance.add({
    name: "numericentry",
    iconName: "icon-text",
    title: "Numeric Entry with Min/Max",
    defaultQuestionTitle: "Numeric Entry with Min/Max",
    questionJSON: {
      "type": "text",
      "maskType": "numeric",
      "maskSettings": {
        "precision": 3,
        "min": 0,
        "max": 5
      }
    }
  });

  const singleLineInputItem = creator.toolbox.getItemByName("text");

  singleLineInputItem.addSubitem({
    name: "numericEntry",
    title: "Numeric Entry with Min/Max",
    json: {
      "type": "numericentry",
      "maskType": "numeric",
      "maskSettings": {
        "precision": 3,
        "min": 0,
        "max": 5
      }
    }
  });

  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "numericentry",
            "name": "question1"
          }
        ]
      }
    ]
  };

  function inputTypeList(question: SurveyElement) {
    const questionAdorner = new QuestionAdornerViewModel(
      creator,
      question,
      <any>undefined
    );
    const convertToAction = questionAdorner.actionContainer.getActionById("convertInputType");
    const popup = convertToAction.popupModel;
    const popupViewModel = new PopupDropdownViewModel(popup); // need for popupModel.onShow
    popup.show();
    return popup.contentComponentData.model;
  }

  const question = creator.survey.getQuestionByName("question1");
  creator.selectElement(question);
  let list = inputTypeList(question);

  const newSubTypeAction = list.getActionById("numericEntry");
  newSubTypeAction.action(newSubTypeAction);
  const questionConverted = creator.survey.getQuestionByName("question1");
  expect(questionConverted.getElement().maskType).toBe("numeric");
  expect(questionConverted.getElement().maskSettings).toBeTruthy();

  list = inputTypeList(questionConverted);
  expect(list.selectedItem.id).toBe("numericEntry");

  surveySettings.animationEnabled = true;
});

test("Check question converter with subitems (types)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const booleans = creator.toolbox.getItemByName("boolean") as QuestionToolboxItem;
  booleans.addSubitem(<any>{ name: "booleandefault", json: { type: "boolean" }, title: "Slider" });
  booleans.addSubitem(<any>{ name: "boolradio", json: { type: "boolean", displayMode: "radio" }, title: "Radio" });
  booleans.addSubitem(<any>{ name: "radio", json: { type: "radiogroup" }, title: "Radiogroup" });

  creator.JSON = {
    elements: [
      { type: "boolean", name: "q1", displayMode: "radio" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  getQuestionConverterList(creator, "q1").getActionById("boolean").items[2].action();
  const questionConverted = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  expect(questionConverted.getType()).toBe("radiogroup");
  expect(questionConverted.choices.length).toBe(3);

  questionConverted.choices[0].text = "abc";
  expect(creator.survey.getQuestionByName("q1").choices[0].text).toBe("abc");

  getQuestionConverterList(creator, "q1").getActionById("dropdown").action();
  expect(creator.survey.getQuestionByName("q1").choices[0].text).toBe("abc");
  expect(creator.survey.getQuestionByName("q1").getType()).toBe("dropdown");

  getQuestionConverterList(creator, "q1").getActionById("boolean").items[2].action();
  expect(creator.survey.getQuestionByName("q1").choices[0].text).toBe("abc");
  expect(creator.survey.getQuestionByName("q1").getType()).toBe("radiogroup");

  surveySettings.animationEnabled = true;
});

test("Check question converter on subitem search", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  creator.JSON = {
    elements: [
      { type: "text", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  const list = getQuestionConverterList(creator, "q1");
  list.filterString = "Email";
  const filteredActions = list.renderedActions.filter(item => list.isItemVisible(item));
  expect(filteredActions).toHaveLength(1);
  filteredActions[0].action();
  const questionConverted = creator.survey.getQuestionByName("q1") as QuestionTextModel;
  expect(questionConverted.inputType).toBe("email");

  surveySettings.animationEnabled = true;
});

test("Check question converter with single subitem (json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  const longTextItem = creator.toolbox.getItemByName("comment");
  longTextItem.addSubitem({
    name: "limitedLongText",
    title: "Limited to 280 characters",
    json: {
      type: "comment",
      maxLength: 280
    }
  });

  creator.JSON = {
    elements: [
      { type: "boolean", name: "q1", displayMode: "radio" },
    ]
  };

  getQuestionConverterList(creator, "q1").getActionById("comment").action();
  expect(creator.survey.getQuestionByName("q1").maxLength).toBe(-1);

  getQuestionConverterList(creator, "q1").getActionById("comment").items[1].action();
  expect(creator.survey.getQuestionByName("q1").maxLength).toBe(280);

  getQuestionConverterList(creator, "q1").getActionById("comment").action();
  expect(creator.survey.getQuestionByName("q1").maxLength).toBe(-1);

  getQuestionConverterList(creator, "q1").getActionById("radiogroup").action();
  expect(creator.survey.getQuestionByName("q1").maxLength).toBe(undefined);

  getQuestionConverterList(creator, "q1").getActionById("comment").items[1].action();
  expect(creator.survey.getQuestionByName("q1").maxLength).toBe(280);

  surveySettings.animationEnabled = true;
});

test("Check question converter with subitems (rating, json)", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)

  const ratingItem = creator.toolbox.getItemByName("rating");

  // Remove Default Subitems
  ratingItem.removeSubitem("labels");
  ratingItem.removeSubitem("stars");
  ratingItem.removeSubitem("smileys");

  ratingItem.title = "Rating Scale";

  ratingItem.addSubitem({
    name: "ratingstars",
    json: {
      type: "rating",
      rateType: "stars"
    },
    title: "Rating Stars"
  });

  ratingItem.addSubitem({
    name: "csat", json:
    {
      type: "rating",
      "rateType": "smileys",
      "rateCount": 5,
      "title": "How satisfied?",
      "minRateDescription": "Very unsatisfied",
      "maxRateDescription": "Very satisfied"
    },
    title: "Customer Satisfaction Score"
  });

  ratingItem.addSubitem({
    name: "nps", json:
    {
      type: "rating",
      "rateType": "labels",
      "title": "How likely?",
      "rateCount": 11,
      "rateMin": 0,
      "rateMax": 10
    },
    title: "Net Promoter Score"
  });

  creator.JSON = {
    elements: [
      { type: "rating", name: "q1" },
    ]
  };
  expect(creator.survey.getQuestionByName("q1").rateCount).toBe(5);
  getQuestionConverterList(creator, "q1").getActionById("rating").items[2].action();
  expect(creator.survey.getQuestionByName("q1").rateCount).toBe(5);
  expect(creator.survey.getQuestionByName("q1").minRateDescription).toBe("Very unsatisfied");
  expect(creator.survey.getQuestionByName("q1").maxRateDescription).toBe("Very satisfied");
  expect(creator.survey.getQuestionByName("q1").title).toBe("How satisfied?");
  getQuestionConverterList(creator, "q1").getActionById("rating").items[3].action();
  expect(creator.survey.getQuestionByName("q1").rateCount).toBe(11);
  expect(creator.survey.getQuestionByName("q1").minRateDescription).toBeFalsy();
  expect(creator.survey.getQuestionByName("q1").maxRateDescription).toBeFalsy();
  expect(creator.survey.getQuestionByName("q1").title).toBe("How likely?");
  getQuestionConverterList(creator, "q1").getActionById("rating").items[2].action();
  expect(creator.survey.getQuestionByName("q1").rateCount).toBe(5);
  expect(creator.survey.getQuestionByName("q1").minRateDescription).toBe("Very unsatisfied");
  expect(creator.survey.getQuestionByName("q1").maxRateDescription).toBe("Very satisfied");
  expect(creator.survey.getQuestionByName("q1").title).toBe("How satisfied?");
  surveySettings.animationEnabled = true;
});

test("Check question adorner expand/collapse animation options", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1", description: "description" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const animationOptions = questionAdorner["getExpandCollapseAnimationOptions"]();

  settings.animationEnabled = true;
  questionAdorner.enableOnElementRerenderedEvent();
  expect(animationOptions.isAnimationEnabled()).toBeFalsy();
  // animation is enabled only when the adorner is rendered inside the visible creator area
  const creatorRootElement = document.createElement("div");
  creatorRootElement.getBoundingClientRect = () => ({ top: 0, left: 0, bottom: 500, right: 800 }) as DOMRect;
  const visibleAdornerElement = document.createElement("div");
  visibleAdornerElement.getBoundingClientRect = () => ({ top: 100, left: 10, bottom: 200, right: 700 }) as DOMRect;
  creator["_rootElementValue"] = creatorRootElement;
  questionAdorner.rootElement = visibleAdornerElement;
  expect(animationOptions.isAnimationEnabled()).toBeTruthy();
  questionAdorner.blockAnimations();
  expect(animationOptions.isAnimationEnabled()).toBeFalsy();
  questionAdorner.releaseAnimations();
  expect(animationOptions.isAnimationEnabled()).toBeTruthy();
  settings.animationEnabled = false;
  expect(animationOptions.isAnimationEnabled()).toBeFalsy();

  const rootElement = document.createElement("div");
  const adornerContentElement = document.createElement("div");
  adornerContentElement.className = "svc-question__content";
  const questionRootElement = document.createElement("div");
  questionRootElement.className = question.getRootCss();
  const questionContentElement = document.createElement("div");
  questionContentElement.className = question.cssClasses.content;
  const dragAreaElement = document.createElement("div");
  dragAreaElement.className = "svc-question__drag-area";
  const descriptionElement = document.createElement("div");
  descriptionElement.className = question.cssDescription;
  const actionsElement = document.createElement("div");
  actionsElement.className = "svc-question__content-actions";

  questionRootElement.appendChild(questionContentElement);
  questionRootElement.appendChild(descriptionElement);
  adornerContentElement.appendChild(dragAreaElement);
  adornerContentElement.appendChild(questionRootElement);
  adornerContentElement.appendChild(actionsElement);
  rootElement.appendChild(adornerContentElement);

  questionAdorner.rootElement = rootElement;

  expect(animationOptions.getAnimatedElement()).toBe(questionContentElement);

  expect(questionAdorner["getInnerAnimatedElements"]()).toEqual([descriptionElement, actionsElement, rootElement]);

  const enterClass = "svc-question--enter";
  const enterOptions = animationOptions.getEnterOptions && animationOptions.getEnterOptions();
  expect(enterOptions?.cssClass).toBe(enterClass);
  enterOptions?.onBeforeRunAnimation && enterOptions?.onBeforeRunAnimation(questionContentElement);
  expect(rootElement.classList.contains(enterClass)).toBeTruthy();
  expect(actionsElement.classList.contains(enterClass)).toBeTruthy();
  expect(descriptionElement.classList.contains(enterClass)).toBeTruthy();
  expect(adornerContentElement.classList.contains(enterClass)).toBeFalsy();
  expect(dragAreaElement.classList.contains(enterClass)).toBeFalsy();
  expect(questionRootElement.classList.contains(enterClass)).toBeFalsy();
  expect(questionContentElement.classList.contains(enterClass)).toBeFalsy();

  expect(rootElement.style.getPropertyValue("--animation-height-to")).toBe("0px");
  expect(actionsElement.style.getPropertyValue("--animation-height-to")).toBe("0px");
  expect(descriptionElement.style.getPropertyValue("--animation-height-to")).toBe("0px");

  enterOptions?.onAfterRunAnimation && enterOptions?.onAfterRunAnimation(questionContentElement);
  expect(rootElement.classList.contains(enterClass)).toBeFalsy();
  expect(actionsElement.classList.contains(enterClass)).toBeFalsy();
  expect(descriptionElement.classList.contains(enterClass)).toBeFalsy();
  expect(rootElement.style.getPropertyValue("--animation-height-to")).toBe("");
  expect(actionsElement.style.getPropertyValue("--animation-height-to")).toBe("");
  expect(descriptionElement.style.getPropertyValue("--animation-height-to")).toBe("");

  const leaveClass = "svc-question--leave";
  const leaveOptions = animationOptions.getLeaveOptions && animationOptions.getLeaveOptions();
  expect(leaveOptions?.cssClass).toBe(leaveClass);
  leaveOptions?.onBeforeRunAnimation && leaveOptions?.onBeforeRunAnimation(questionContentElement);
  expect(rootElement.classList.contains(leaveClass)).toBeTruthy();
  expect(actionsElement.classList.contains(leaveClass)).toBeTruthy();
  expect(descriptionElement.classList.contains(leaveClass)).toBeTruthy();
  expect(adornerContentElement.classList.contains(leaveClass)).toBeFalsy();
  expect(dragAreaElement.classList.contains(leaveClass)).toBeFalsy();
  expect(questionRootElement.classList.contains(leaveClass)).toBeFalsy();
  expect(questionContentElement.classList.contains(leaveClass)).toBeFalsy();

  expect(rootElement.style.getPropertyValue("--animation-height-to")).toBe("0px");
  expect(actionsElement.style.getPropertyValue("--animation-height-to")).toBe("0px");
  expect(descriptionElement.style.getPropertyValue("--animation-height-to")).toBe("0px");

  leaveOptions?.onAfterRunAnimation && leaveOptions?.onAfterRunAnimation(questionContentElement);
  expect(rootElement.classList.contains(leaveClass)).toBeFalsy();
  expect(actionsElement.classList.contains(leaveClass)).toBeFalsy();
  expect(descriptionElement.classList.contains(leaveClass)).toBeFalsy();
  expect(rootElement.style.getPropertyValue("--animation-height-to")).toBe("");
  expect(actionsElement.style.getPropertyValue("--animation-height-to")).toBe("");
  expect(descriptionElement.style.getPropertyValue("--animation-height-to")).toBe("");
});

test("Check question getAnimatedElement methods - title location left", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1", description: "description", titleLocation: "left" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const animationOptions = questionAdorner["getExpandCollapseAnimationOptions"]();
  const rootElement = document.createElement("div");
  const adornerContentElement = document.createElement("div");
  adornerContentElement.className = "svc-question__content";
  const questionRootElement = document.createElement("div");
  questionRootElement.className = question.getRootCss();
  const questionContentElement = document.createElement("div");
  questionContentElement.className = question.cssClasses.content;
  const dragAreaElement = document.createElement("div");
  dragAreaElement.className = "svc-question__drag-area";
  const descriptionElement = document.createElement("div");
  descriptionElement.className = question.cssDescription;
  const actionsElement = document.createElement("div");
  actionsElement.className = "svc-question__content-actions";
  questionRootElement.appendChild(questionContentElement);
  questionRootElement.appendChild(descriptionElement);
  adornerContentElement.appendChild(dragAreaElement);
  adornerContentElement.appendChild(questionRootElement);
  adornerContentElement.appendChild(actionsElement);
  rootElement.appendChild(adornerContentElement);
  questionAdorner.rootElement = rootElement;

  expect(questionAdorner["getInnerAnimatedElements"]()).toEqual([actionsElement, rootElement]);
  expect(animationOptions.getAnimatedElement()).toBe(questionRootElement);
});

test("Check panel getAnimatedElement methods", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "panel", name: "p1", description: "description" },
    ]
  };
  const panel = creator.survey.getPanelByName("p1");
  creator.selectElement(panel);
  const panelAdorner = new QuestionAdornerViewModel(
    creator,
    panel,
    <any>undefined
  );
  const animationOptions = panelAdorner["getExpandCollapseAnimationOptions"]();
  const rootElement = document.createElement("div");
  const adornerContentElement = document.createElement("div");
  adornerContentElement.className = "svc-question__content";
  const panelRootElement = document.createElement("div");
  panelRootElement.className = panel.getContainerCss();
  const panelContentElement = document.createElement("div");
  panelContentElement.className = panel.cssClasses.panel.content;
  const dragAreaElement = document.createElement("div");
  dragAreaElement.className = "svc-question__drag-area";
  const descriptionElement = document.createElement("div");
  descriptionElement.className = panel.cssDescription;
  const actionsElement = document.createElement("div");
  actionsElement.className = "svc-question__content-actions";
  panelRootElement.appendChild(panelContentElement);
  panelRootElement.appendChild(descriptionElement);
  adornerContentElement.appendChild(dragAreaElement);
  adornerContentElement.appendChild(panelRootElement);
  adornerContentElement.appendChild(actionsElement);
  rootElement.appendChild(adornerContentElement);
  panelAdorner.rootElement = rootElement;

  expect(panelAdorner["getInnerAnimatedElements"]()).toEqual([descriptionElement, actionsElement, rootElement]);
  expect(animationOptions.getAnimatedElement()).toBe(panelContentElement);
});

test("Don't reset collapased state for moved question", () => {
  const creator = new CreatorTester();
  creator.expandCollapseButtonVisibility = "onhover";
  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [{ "type": "text", "name": "question1" }]
      },
      {
        "name": "page2",
        "elements": [{ "type": "text", "name": "question2" }]
      },
    ]
  };
  const page1 = creator.survey.pages[0];
  const page2 = creator.survey.pages[1];
  let pageAdorner = new PageAdorner(creator, page1);
  creator.collapseAllPagesOnDragStart(page1);
  expect(pageAdorner.collapsed).toBeTruthy();
  creator.designerStateManager.suspend();
  creator.survey.pages.splice(0, 1);
  creator.survey.pages.splice(1, 0, page1);
  pageAdorner = new PageAdorner(creator, page1);
  creator.designerStateManager.release();
  creator.restoreElementsState();
  expect(pageAdorner.collapsed).toBeTruthy();
});

test("Panel dynamic template panel shouldn't render collapsed", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();
  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "paneldynamic",
            "name": "paneldynamic1",
            "state": "expanded",
            "visible": false,
            "templateElements": [
              {
                "type": "text",
                "name": "question1"
              }
            ],
            "panelCount": 1,
            "minPanelCount": 1,
            "panelsState": "firstExpanded"
          }
        ]
      }
    ]
  };
  const question = creator.survey.getQuestionByName("paneldynamic1") as QuestionPanelDynamicModel;
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question.template,
    <any>undefined
  );

  expect(questionAdorner.collapsed).toBeFalsy();
  expect(questionAdorner.needToRenderContent).toBeTruthy();

  questionAdorner.collapsed = true;
  expect(questionAdorner.collapsed).toBeTruthy();
  expect(questionAdorner.needToRenderContent).toBeTruthy();

  questionAdorner["restoreState"]();
  expect(questionAdorner.collapsed).toBeTruthy();
  expect(questionAdorner.needToRenderContent).toBeTruthy();

  surveySettings.animationEnabled = true;
});

test("Check question converter subitems", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const booleans = creator.toolbox.getItemByName("boolean") as QuestionToolboxItem;

  creator.JSON = {
    elements: [
      { type: "boolean", name: "q1" },
    ]
  };
  const question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  const subitems = getQuestionConverterList(creator, "q1").getActionById("rating").items;
  expect(subitems.length).toBe(3);

  surveySettings.animationEnabled = true;
});

test("Check question converter subitems", (): any => {
  surveySettings.animationEnabled = false;
  const creator = new CreatorTester();

  // create subitems from new items (the same type, different json)
  const text = creator.toolbox.getItemByName("text") as QuestionToolboxItem;
  const number = text.getSubitem("number");

  expect(text.needDefaultSubitem).toBeUndefined();
  QuestionAdornerViewModel.checkForNeedDefaultSubitems(creator.toolbox.items);
  expect(text.needDefaultSubitem).toBeFalsy();

  text.needDefaultSubitem = true;
  QuestionAdornerViewModel.checkForNeedDefaultSubitems(creator.toolbox.items);
  expect(text.needDefaultSubitem).toBeTruthy(); // needDefaultSubitem is not recalculated

  text.removeSubitem(number);
  QuestionAdornerViewModel.checkForNeedDefaultSubitems(creator.toolbox.items);
  expect(text.needDefaultSubitem).toBeFalsy(); // needDefaultSubitem is recalculated after removeSubitem

  text.needDefaultSubitem = true;
  text.addSubitem(number);
  QuestionAdornerViewModel.checkForNeedDefaultSubitems(creator.toolbox.items);
  expect(text.needDefaultSubitem).toBeFalsy(); // needDefaultSubitem is recalculated after addSubitem

  text.needDefaultSubitem = true;
  text.clearSubitems();
  QuestionAdornerViewModel.checkForNeedDefaultSubitems(creator.toolbox.items);
  expect(text.needDefaultSubitem).toBeFalsy(); // needDefaultSubitem is recalculated after clearSubitems

  surveySettings.animationEnabled = true;
});
describe("convertInputType builds its list when the popup opens", () => {
  const textIds = "color,date,datetime-local,email,month,number,password,range,tel,text-default,time,url,week";
  const textIdsNoEmail = "color,date,datetime-local,month,number,password,range,tel,text-default,time,url,week";
  const ratingIds = "labels,stars,smileys";
  const withTel = (creator: CreatorTester, index?: number) => {
    creator.toolbox.addItem(<any>{ name: "phone", title: "Phone", json: { type: "text", inputType: "tel" }, category: "custom" }, index);
    return creator;
  };
  const withText2 = (creator: CreatorTester, index?: number) => {
    creator.toolbox.addItem(<any>{ name: "text2", title: "Text 2", json: { type: "text" }, category: "custom" }, index);
    creator.toolbox.getItemByName("text2").addSubitem(<any>{ name: "tel2", title: "Tel 2", json: { type: "text", inputType: "tel" } });
    return creator;
  };
  const noSubitems = (creator: CreatorTester) => {
    creator.toolbox.showSubitems = false;
    return creator;
  };
  const withRadiogroupSubitem = (creator: CreatorTester) => {
    creator.toolbox.getItemByName("radiogroup").addSubitem(<any>{ name: "rg2", title: "Two columns", json: { type: "radiogroup", colCount: 2 } });
    return creator;
  };
  const creators: { [name: string]: () => CreatorTester } = {
    default: () => new CreatorTester(),
    noSubitems: () => noSubitems(new CreatorTester()),
    customJson: () => {
      const creator = withTel(new CreatorTester());
      const booleans = creator.toolbox.getItemByName("boolean");
      booleans.addSubitem(<any>{ name: "boolradio", json: { type: "boolean", displayMode: "radio" }, title: "Radio" });
      booleans.addSubitem(<any>{ name: "boolcheckbox", json: { type: "boolean", displayMode: "checkbox" }, title: "Checkbox" });
      return creator;
    },
    telItemFirst: () => withTel(new CreatorTester(), 0),
    telItemFirstNoSubitems: () => noSubitems(withTel(new CreatorTester(), 0)),
    text2Last: () => withText2(new CreatorTester()),
    text2First: () => withText2(new CreatorTester(), 0),
    text2FirstNoSubitems: () => noSubitems(withText2(new CreatorTester(), 0)),
    restricted: () => new CreatorTester({ questionTypes: ["text", "rating", "checkbox"] }),
    typeNotAvailable: () => new CreatorTester({ questionTypes: ["rating", "checkbox"] }),
    removedSubitem: () => {
      const creator = new CreatorTester();
      creator.toolbox.getItemByName("text").removeSubitem("email");
      return creator;
    },
    removedSubitemNoSubitems: () => {
      const creator = noSubitems(new CreatorTester());
      creator.toolbox.getItemByName("text").removeSubitem("email");
      return creator;
    },
    clearedSubitems: () => {
      const creator = new CreatorTester();
      creator.toolbox.getItemByName("text").clearSubitems();
      return creator;
    },
    matrixSubitems: () => {
      const creator = new CreatorTester();
      const matrixItem = creator.toolbox.getItemByName("matrix");
      matrixItem.addSubitem(<any>{ name: "matrixdefault", json: { type: "matrix" }, title: "Single-Select" });
      matrixItem.addSubitem(creator.toolbox.getItemByName("matrixdropdown"));
      matrixItem.addSubitem(creator.toolbox.getItemByName("matrixdynamic"));
      creator.toolbox.removeItem("matrixdropdown");
      creator.toolbox.removeItem("matrixdynamic");
      return creator;
    },
    radiogroupSubitems: () => withRadiogroupSubitem(new CreatorTester()),
    radiogroupSubitemsNoSubitems: () => withRadiogroupSubitem(noSubitems(new CreatorTester())),
    german: () => {
      const creator = new CreatorTester();
      creator.locale = "de";
      return creator;
    },
  };
  // Generated once on master faa307505, before the list was built on demand, and pasted here.
  // [case, toolbox item path or question JSON, title (null: no action), list item ids after the popup opens, selected item id after it opens]
  const baseline: Array<[string, any, string, string?, string?]> = [
    ["default", "radiogroup", null],
    ["default", "rating", "Labels", ratingIds, "labels"],
    ["default", "rating/labels", "Labels", ratingIds, "labels"],
    ["default", "rating/stars", "Stars", ratingIds, "stars"],
    ["default", "rating/smileys", "Smileys", ratingIds, "smileys"],
    ["default", "slider", null],
    ["default", "checkbox", null],
    ["default", "dropdown", null],
    ["default", "tagbox", null],
    ["default", "boolean", null],
    ["default", "file", null],
    ["default", "imagepicker", null],
    ["default", "ranking", null],
    ["default", "text", "Text", textIds, "text-default"],
    ["default", "text/color", "Color", textIds, "color"],
    ["default", "text/date", "Date", textIds, "date"],
    ["default", "text/datetime-local", "Date and Time", textIds, "datetime-local"],
    ["default", "text/email", "Email", textIds, "email"],
    ["default", "text/month", "Month", textIds, "month"],
    ["default", "text/number", "Number", textIds, "number"],
    ["default", "text/password", "Password", textIds, "password"],
    ["default", "text/range", "Range", textIds, "range"],
    ["default", "text/tel", "Phone Number", textIds, "tel"],
    ["default", "text/text-default", "Text", textIds, "text-default"],
    ["default", "text/time", "Time", textIds, "time"],
    ["default", "text/url", "URL", textIds, "url"],
    ["default", "text/week", "Week", textIds, "week"],
    ["default", "comment", null],
    ["default", "multipletext", null],
    ["default", "paneldynamic", null],
    ["default", "matrix", null],
    ["default", "matrixdropdown", null],
    ["default", "matrixdynamic", null],
    ["default", "html", null],
    ["default", "expression", null],
    ["default", "image", null],
    ["default", "signaturepad", null],
    ["default", "filter", null],
    ["noSubitems", "radiogroup", null],
    ["noSubitems", "rating", "Labels", ratingIds, null],
    ["noSubitems", "rating/labels", "Labels", ratingIds, null],
    ["noSubitems", "rating/stars", "Stars", ratingIds, null],
    ["noSubitems", "rating/smileys", "Smileys", ratingIds, null],
    ["noSubitems", "slider", null],
    ["noSubitems", "checkbox", null],
    ["noSubitems", "dropdown", null],
    ["noSubitems", "tagbox", null],
    ["noSubitems", "boolean", null],
    ["noSubitems", "file", null],
    ["noSubitems", "imagepicker", null],
    ["noSubitems", "ranking", null],
    ["noSubitems", "text", "Text", textIds, null],
    ["noSubitems", "text/color", "Color", textIds, null],
    ["noSubitems", "text/date", "Date", textIds, null],
    ["noSubitems", "text/datetime-local", "Date and Time", textIds, null],
    ["noSubitems", "text/email", "Email", textIds, null],
    ["noSubitems", "text/month", "Month", textIds, null],
    ["noSubitems", "text/number", "Number", textIds, null],
    ["noSubitems", "text/password", "Password", textIds, null],
    ["noSubitems", "text/range", "Range", textIds, null],
    ["noSubitems", "text/tel", "Phone Number", textIds, null],
    ["noSubitems", "text/text-default", "Text", textIds, null],
    ["noSubitems", "text/time", "Time", textIds, null],
    ["noSubitems", "text/url", "URL", textIds, null],
    ["noSubitems", "text/week", "Week", textIds, null],
    ["noSubitems", "comment", null],
    ["noSubitems", "multipletext", null],
    ["noSubitems", "paneldynamic", null],
    ["noSubitems", "matrix", null],
    ["noSubitems", "matrixdropdown", null],
    ["noSubitems", "matrixdynamic", null],
    ["noSubitems", "html", null],
    ["noSubitems", "expression", null],
    ["noSubitems", "image", null],
    ["noSubitems", "signaturepad", null],
    ["noSubitems", "filter", null],
    ["customJson", "radiogroup", null],
    ["customJson", "rating", "Labels", ratingIds, "labels"],
    ["customJson", "rating/labels", "Labels", ratingIds, "labels"],
    ["customJson", "rating/stars", "Stars", ratingIds, "stars"],
    ["customJson", "rating/smileys", "Smileys", ratingIds, "smileys"],
    ["customJson", "slider", null],
    ["customJson", "checkbox", null],
    ["customJson", "dropdown", null],
    ["customJson", "tagbox", null],
    ["customJson", "boolean", "Yes/No (Boolean)", "boolean-default,boolradio,boolcheckbox", "boolean-default"],
    ["customJson", "boolean/boolradio", "Radio", "boolean-default,boolradio,boolcheckbox", "boolradio"],
    ["customJson", "boolean/boolcheckbox", "Checkbox", "boolean-default,boolradio,boolcheckbox", "boolcheckbox"],
    ["customJson", "file", null],
    ["customJson", "imagepicker", null],
    ["customJson", "ranking", null],
    ["customJson", "text", "Text", textIds, "text-default"],
    ["customJson", "text/color", "Color", textIds, "color"],
    ["customJson", "text/date", "Date", textIds, "date"],
    ["customJson", "text/datetime-local", "Date and Time", textIds, "datetime-local"],
    ["customJson", "text/email", "Email", textIds, "email"],
    ["customJson", "text/month", "Month", textIds, "month"],
    ["customJson", "text/number", "Number", textIds, "number"],
    ["customJson", "text/password", "Password", textIds, "password"],
    ["customJson", "text/range", "Range", textIds, "range"],
    ["customJson", "text/tel", "Phone Number", textIds, "tel"],
    ["customJson", "text/text-default", "Text", textIds, "text-default"],
    ["customJson", "text/time", "Time", textIds, "time"],
    ["customJson", "text/url", "URL", textIds, "url"],
    ["customJson", "text/week", "Week", textIds, "week"],
    ["customJson", "comment", null],
    ["customJson", "multipletext", null],
    ["customJson", "paneldynamic", null],
    ["customJson", "matrix", null],
    ["customJson", "matrixdropdown", null],
    ["customJson", "matrixdynamic", null],
    ["customJson", "html", null],
    ["customJson", "expression", null],
    ["customJson", "image", null],
    ["customJson", "signaturepad", null],
    ["customJson", "filter", null],
    ["customJson", "phone", "Phone Number", textIds, "tel"],
    ["telItemFirst", { type: "text", name: "q1" }, "Text", textIds, "text-default"],
    ["telItemFirst", { type: "text", name: "q1", inputType: "email" }, "Email", textIds, "email"],
    ["telItemFirst", { type: "text", name: "q1", inputType: "tel" }, "Phone Number", textIds, "tel"],
    ["telItemFirstNoSubitems", { type: "text", name: "q1" }, "Text", textIds, null],
    ["telItemFirstNoSubitems", { type: "text", name: "q1", inputType: "email" }, "Email", textIds, null],
    ["telItemFirstNoSubitems", { type: "text", name: "q1", inputType: "tel" }, "Phone Number", textIds, null],
    ["text2Last", { type: "text", name: "q1" }, "Text 2", "text2-default,tel2", "text2-default"],
    ["text2Last", { type: "text", name: "q1", inputType: "email" }, "Text 2", "text2-default,tel2", "text2-default"],
    ["text2Last", { type: "text", name: "q1", inputType: "tel" }, "Tel 2", "text2-default,tel2", "tel2"],
    ["text2First", { type: "text", name: "q1" }, "Text", textIds, "text-default"],
    ["text2First", { type: "text", name: "q1", inputType: "email" }, "Email", textIds, "email"],
    ["text2First", { type: "text", name: "q1", inputType: "tel" }, "Phone Number", textIds, "tel"],
    ["text2FirstNoSubitems", { type: "text", name: "q1" }, "Text", textIds, null],
    ["text2FirstNoSubitems", { type: "text", name: "q1", inputType: "email" }, "Email", textIds, null],
    ["text2FirstNoSubitems", { type: "text", name: "q1", inputType: "tel" }, "Phone Number", textIds, null],
    ["restricted", "text", "Text", textIds, "text-default"],
    ["restricted", "text/color", "Color", textIds, "color"],
    ["restricted", "text/date", "Date", textIds, "date"],
    ["restricted", "text/datetime-local", "Date and Time", textIds, "datetime-local"],
    ["restricted", "text/email", "Email", textIds, "email"],
    ["restricted", "text/month", "Month", textIds, "month"],
    ["restricted", "text/number", "Number", textIds, "number"],
    ["restricted", "text/password", "Password", textIds, "password"],
    ["restricted", "text/range", "Range", textIds, "range"],
    ["restricted", "text/tel", "Phone Number", textIds, "tel"],
    ["restricted", "text/text-default", "Text", textIds, "text-default"],
    ["restricted", "text/time", "Time", textIds, "time"],
    ["restricted", "text/url", "URL", textIds, "url"],
    ["restricted", "text/week", "Week", textIds, "week"],
    ["restricted", "rating", "Labels", ratingIds, "labels"],
    ["restricted", "rating/labels", "Labels", ratingIds, "labels"],
    ["restricted", "rating/stars", "Stars", ratingIds, "stars"],
    ["restricted", "rating/smileys", "Smileys", ratingIds, "smileys"],
    ["restricted", "checkbox", null],
    ["typeNotAvailable", { type: "text", name: "q1", inputType: "email" }, null],
    ["removedSubitem", { type: "text", name: "q1", inputType: "email" }, "Email", textIdsNoEmail, null],
    ["removedSubitemNoSubitems", { type: "text", name: "q1", inputType: "email" }, "Email", textIdsNoEmail, null],
    ["clearedSubitems", { type: "text", name: "q1", inputType: "email" }, null],
    ["matrixSubitems", { type: "matrix", name: "q1" }, "Single-Select", "matrixdefault,matrixdropdown,matrixdynamic", "matrixdefault"],
    ["matrixSubitems", { type: "matrixdropdown", name: "q1" }, "Multi-Select Matrix", "matrixdefault,matrixdropdown,matrixdynamic", "matrixdropdown"],
    ["matrixSubitems", { type: "matrixdynamic", name: "q1" }, "Dynamic Matrix", "matrixdefault,matrixdropdown,matrixdynamic", "matrixdynamic"],
    ["radiogroupSubitems", { type: "radiogroup", name: "q1" }, "Radio Button Group", "radiogroup-default,rg2", "radiogroup-default"],
    ["radiogroupSubitems", { type: "radiogroup", name: "q1", colCount: 2 }, "Two columns", "radiogroup-default,rg2", "rg2"],
    ["radiogroupSubitems", { type: "radiogroup", name: "q1", colCount: 3 }, "Radio Button Group", "radiogroup-default,rg2", "radiogroup-default"],
    ["radiogroupSubitemsNoSubitems", { type: "radiogroup", name: "q1" }, null],
    ["radiogroupSubitemsNoSubitems", { type: "radiogroup", name: "q1", colCount: 2 }, null],
    ["german", { type: "text", name: "q1" }, "Text", textIds, "text-default"],
    ["german", { type: "text", name: "q1", inputType: "email" }, "E-Mail", textIds, "email"],
    ["german", { type: "rating", name: "q1", rateType: "stars" }, "Sterne", ratingIds, "stars"],
  ];
  const caseNames = Object.keys(creators);
  // Every question toolbox item and subitem, named as the path rows of the table name them.
  // Components that other tests in this file register (and leave registered) are skipped.
  const getToolboxQuestionJsons = (creator: CreatorTester): Array<{ path: string, json: any }> => {
    const res = [];
    creator.toolbox.items.forEach(item => {
      if (ComponentCollection.Instance.getCustomQuestionByName(item.name)) return;
      [item].concat(item.items || []).forEach(i => {
        if (!i.json?.type || i.isPanel || i.json.type === "panel") return;
        res.push({ path: i === item ? item.name : item.name + "/" + i.name, json: { ...JSON.parse(JSON.stringify(i.json)), name: "q1" } });
      });
    });
    return res;
  };
  const getCaseRows = (caseName: string, creator: CreatorTester): Array<{ row: Array<any>, json: any }> => {
    const rows = baseline.filter(r => r[0] === caseName);
    if (typeof rows[0][1] !== "string") return rows.map(row => ({ row, json: row[1] }));
    const jsons = getToolboxQuestionJsons(creator);
    expect(rows.map(r => r[1])).toEqual(jsons.map(j => j.path));
    return rows.map((row, index) => ({ row, json: jsons[index].json }));
  };
  const createAdorner = (creator: CreatorTester, json: any): QuestionAdornerViewModel => {
    creator.JSON = { elements: [json] };
    return new QuestionAdornerViewModel(creator, creator.survey.getAllQuestions()[0], <any>undefined);
  };
  const openPopup = (action: Action) => {
    new PopupDropdownViewModel(action.popupModel); // need for popupModel.onShow
    action.popupModel.show();
    return action.popupModel.contentComponentData.model;
  };
  beforeEach(() => { surveySettings.animationEnabled = false; });
  afterEach(() => { surveySettings.animationEnabled = true; });

  test.each(caseNames)("the action and its title are the same as before: %s", (caseName: string) => {
    const creator = creators[caseName]();
    getCaseRows(caseName, creator).forEach(({ row, json }) => {
      const action = createAdorner(creator, json).actionContainer.getActionById("convertInputType");
      expect(action ? action.title : null, JSON.stringify(row[1])).toBe(row[2]);
      if (action) expect(action.visible, JSON.stringify(row[1])).toBe(true);
    });
  });
  test.each(caseNames)("no list before the popup opens, the same list after it opens: %s", (caseName: string) => {
    const creator = creators[caseName]();
    getCaseRows(caseName, creator).filter(({ row }) => row[2] !== null).forEach(({ row, json }) => {
      const createItemSpy = vi.spyOn(creator, "createIActionBarItemByClass");
      const action = createAdorner(creator, json).actionContainer.getActionById("convertInputType");
      expect(createItemSpy, JSON.stringify(row[1])).toHaveBeenCalledTimes(0);
      createItemSpy.mockRestore();
      expect(action.popupModel.contentComponentData.model.actions.length).toBe(0);
      const list = openPopup(action);
      expect(list.actions.map(a => a.id).join(","), JSON.stringify(row[1])).toBe(row[3]);
      expect(list.selectedItem?.id ?? null, JSON.stringify(row[1])).toBe(row[4]);
      action.popupModel.hide();
    });
  });
  test("the subtype changes while the popup is closed: the title follows, the list is built on the next open", () => {
    // [creator, question JSON, property, title at build, [value, title after the change], list item ids and selected item id on the next open]
    const sequences: Array<[() => CreatorTester, any, string, string, Array<[string, string]>, string, string]> = [
      [creators.default, { type: "rating", name: "q1" }, "rateType", "Labels", [["stars", "Stars"], ["smileys", "Smileys"]], ratingIds, "smileys"],
      [creators.default, { type: "text", name: "q1" }, "inputType", "Text", [["email", "Email"], ["tel", "Phone Number"], ["text", "Text"]], textIds, "text-default"],
      [creators.telItemFirst, { type: "text", name: "q1", inputType: "email" }, "inputType", "Email", [["tel", "Phone Number"], ["url", "URL"]], textIds, "url"],
      [creators.text2First, { type: "text", name: "q1", inputType: "email" }, "inputType", "Email", [["tel", "Phone Number"], ["url", "URL"]], textIds, "url"],
      [creators.noSubitems, { type: "text", name: "q1" }, "inputType", "Text", [["email", "Email"], ["tel", "Phone Number"]], textIds, null],
    ];
    sequences.forEach(([createCreator, json, propName, buildTitle, changes, ids, selectedId]) => {
      const adorner = createAdorner(createCreator(), json);
      const question = adorner.element as any;
      const action = adorner.actionContainer.getActionById("convertInputType");
      const list = action.popupModel.contentComponentData.model;
      expect(action.title).toBe(buildTitle);
      changes.forEach(([value, title]) => {
        question[propName] = value;
        expect(action.title, value).toBe(title);
        expect(list.actions.length, value).toBe(0);
      });
      openPopup(action);
      expect(list.actions.map(a => a.id).join(",")).toBe(ids);
      expect(list.selectedItem?.id ?? null).toBe(selectedId);
    });
  });
  test("the subtype changes while the popup is open: the title and the list follow", () => {
    // [creator, question JSON, property, [value, title and selected item id after the change], list item ids]
    const sequences: Array<[() => CreatorTester, any, string, Array<[string, string, string]>, string]> = [
      [creators.default, { type: "rating", name: "q1" }, "rateType", [["stars", "Stars", "stars"], ["smileys", "Smileys", "smileys"]], ratingIds],
      [creators.telItemFirst, { type: "text", name: "q1", inputType: "email" }, "inputType", [["tel", "Phone Number", "tel"], ["url", "URL", "url"]], textIds],
      [creators.text2First, { type: "text", name: "q1", inputType: "email" }, "inputType", [["tel", "Phone Number", "tel"], ["url", "URL", "url"]], textIds],
    ];
    sequences.forEach(([createCreator, json, propName, changes, ids]) => {
      const adorner = createAdorner(createCreator(), json);
      const question = adorner.element as any;
      const action = adorner.actionContainer.getActionById("convertInputType");
      const list = openPopup(action);
      changes.forEach(([value, title, selectedId]) => {
        question[propName] = value;
        expect(action.title, value).toBe(title);
        expect(list.selectedItem?.id ?? null, value).toBe(selectedId);
      });
      expect(list.actions.map(a => a.id).join(",")).toBe(ids);
    });
  });
});
test("Test showHiddenTitle functionality", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      {
        type: "paneldynamic",
        name: "question1",
        templateElements: [
          {
            type: "text",
            name: "question2"
          }
        ],
        templateQuestionTitleLocation: "left"
      },
      {
        type: "matrixdropdown",
        name: "question3",
        columns: [{ name: "col", cellType: "text" }],
        detailElements: [
          {
            type: "paneldynamic",
            name: "question4",
            templateElements: [
              {
                type: "text",
                name: "question5"
              }
            ],
            templateQuestionTitleLocation: "left"
          }
        ],
        detailPanelMode: "underRow",
        rows: ["row1", "row2"]
      },
      {
        type: "text",
        name: "question6",
        titleLocation: "left"
      }
    ]
  };
  const question6 = creator.survey.getQuestionByName("question6") as QuestionTextModel;
  expect(new QuestionAdornerViewModel(creator, question6, <any>undefined).showHiddenTitle).toBeTruthy();
  const question1 = creator.survey.getQuestionByName("question1") as QuestionPanelDynamicModel;
  const question2 = question1.panels[0].getQuestionByName("question2") as QuestionTextModel;
  expect(new QuestionAdornerViewModel(creator, question2, <any>undefined).showHiddenTitle).toBeTruthy();
  const question3 = creator.survey.getQuestionByName("question3") as QuestionMatrixDropdownModel;
  question3.visibleRows[0].showDetailPanel();
  const panel = question3.visibleRows[0].detailPanel;
  const dPanel = panel.getQuestionByName("question4") as QuestionPanelDynamicModel;
  const question5 = dPanel.panels[0].getQuestionByName("question5") as QuestionTextModel;
  expect(new QuestionAdornerViewModel(creator, question5, <any>undefined).showHiddenTitle).toBeTruthy();
});

test("Nested choice content panel shows the drop-over highlight while dragging over it", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  const panel = (question.choices[0] as any).panel;
  // The choice content panel is a non-interactive nested element, but it still acts as a drop target.
  expect(panel.isInteractiveDesignElement).toBeFalsy();

  const panelAdorner = new QuestionAdornerViewModel(creator, panel, <any>undefined);
  expect(panelAdorner.css().indexOf("svc-question__content--drag-over-inside")).toBe(-1);

  panelAdorner.dropIndicatorPosition = DropIndicatorPosition.Inside;
  expect(panelAdorner.css().indexOf("svc-question__content--drag-over-inside")).not.toBe(-1);
});
test("Expression question: the banner shows its expression", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "price" },
      { type: "text", name: "quantity" },
      { type: "expression", name: "total", expression: "{price} * {quantity}" }
    ]
  };
  const total = creator.survey.getQuestionByName("total");
  const adorner = new QuestionAdornerViewModel(creator, total, <any>undefined);
  expect(adorner.isBannerShowing).toBe(true);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("{price} * {quantity}");
  // no link: the field edits the expression in place
  expect(params.actionText).toBe("");
  expect(params.expression).toBe(adorner.expressionBanner);
  expect(params.expression.fieldText).toBe("{price} * {quantity}");
  expect(params.expression.fieldLabel).toBe("Edit expression");

  const price = creator.survey.getQuestionByName("price");
  const priceAdorner = new QuestionAdornerViewModel(creator, price, <any>undefined);
  expect(priceAdorner.isBannerShowing).toBe(false);
  expect(priceAdorner.createBannerParams()).toBeFalsy();
});
test("Expression question: the banner shows a placeholder when the expression is empty", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.isBannerShowing).toBe(true);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("No expression set");
  expect(params.expression.fieldText).toBe("No expression set");
});
test("Expression question: the banner text updates when the expression changes", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.expressionBannerText).toBe("1 + 1");
  // The renderers re-render on the adorner's own property changes, not on the question's.
  let changedCount = 0;
  adorner.registerFunctionOnPropertyValueChanged("expressionBannerText", () => changedCount++);
  q1.expression = "{a} + {b}";
  expect(changedCount).toBe(1);
  expect(adorner.expressionBannerText).toBe("{a} + {b}");
  expect(adorner.createBannerParams().text).toBe("{a} + {b}");
  q1.expression = "";
  expect(changedCount).toBe(2);
  expect(adorner.createBannerParams().text).toBe("No expression set");

  // The adorner stops following the question it is detached from.
  adorner.detachFromUI();
  q1.expression = "5";
  expect(changedCount).toBe(2);
});
test("Expression question: the banner model lives while the adorner holds an Expression question", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q0" }, { type: "expression", name: "q1", expression: "1" }, { type: "expression", name: "q2", expression: "2" }] };
  const q0 = creator.survey.getQuestionByName("q0");
  const q1 = creator.survey.getQuestionByName("q1");
  expect(new QuestionAdornerViewModel(creator, q0, <any>undefined).expressionBanner).toBeUndefined();
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  const banner = adorner.expressionBanner;
  expect(banner.getType()).toBe("expressionbanner");
  expect(banner.question).toBe(q1);
  expect(banner.text).toBe("1");
  adorner.attachToUI(creator.survey.getQuestionByName("q2"));
  expect(banner.isDisposed).toBe(true);
  expect(adorner.expressionBanner.question.name).toBe("q2");
  expect(adorner.expressionBannerText).toBe("2");
  adorner.attachToUI(q0);
  expect(adorner.expressionBanner).toBeUndefined();
  expect(adorner.createBannerParams()).toBeNull();
});
test("Expression question: the adorner's banner text follows an edit kept for its error", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  // The renderers that redraw only on the adorner's properties show the text kept for the error too
  let changedCount = 0;
  adorner.registerFunctionOnPropertyValueChanged("expressionBannerText", () => changedCount++);
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "1 +");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("1 + 1");
  expect(changedCount).toBe(1);
  expect(adorner.expressionBannerText).toBe("1 +");
  expect(adorner.createBannerParams().text).toBe("1 +");
  question.expression = "2";
  expect(changedCount).toBe(2);
  expect(adorner.expressionBannerText).toBe("2");
});
test("Expression question: the banner shortens long and multiline expressions", (): any => {
  const creator = new CreatorTester();
  const longExpression = "iif({q1} > 10, " + "{a} + ".repeat(30) + "{b}, 0)";
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "iif({a} > 1,\n    {b},\n\t{c})" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.createBannerParams().text).toBe("iif({a} > 1, {b}, {c})");
  q1.expression = longExpression;
  const text = adorner.createBannerParams().text;
  expect(longExpression.length > 100).toBe(true);
  expect(text.length).toBe(100);
  expect(text).toBe(longExpression.substring(0, 97) + "...");
});
test("Expression question: the banner field shows the whole expression, up to the editor's max rows", (): any => {
  const creator = new CreatorTester();
  const longExpression = "iif({q1} > 10, " + "{a} + ".repeat(30) + "{b}, 0)";
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "iif({a} > 1,\n    {b},\n\t{c})" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  // the field keeps the line breaks, as the editor does: the text stays in place when the editor opens
  expect(adorner.createBannerParams().expression.fieldText).toBe("iif({a} > 1,\n    {b},\n\t{c})");
  let changedCount = 0;
  adorner.expressionBanner.registerFunctionOnPropertyValueChanged("fieldText", () => changedCount++);
  q1.expression = longExpression;
  expect(changedCount).toBe(1);
  expect(adorner.createBannerParams().expression.fieldText).toBe(longExpression);
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe(longExpression);
  expect(adorner.createBannerParams().expression.fieldMaxRows).toBe(adorner.expressionBanner.editor.maxRows);
  expect(adorner.expressionBanner.editor.maxRows).toBe(10);
  adorner.expressionBanner.cancelEditing();

  // a string literal's line break: the editor's \n escape
  q1.expression = "'a\nb'";
  expect(adorner.createBannerParams().expression.fieldText).toBe("'a\\nb'");
});
test("Expression question: the banner field is not editable when the expression property is hidden or the creator is read-only", (): any => {
  const creator = new CreatorTester();
  let canShowExpression = false;
  creator.onPropertyShowing.add((_, options) => {
    if (options.property.name === "expression") options.show = canShowExpression;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  let params = adorner.createBannerParams();
  expect(adorner.isBannerShowing).toBe(true);
  expect(params.text).toBe("1 + 1");
  expect(params.expression).toBeUndefined();

  canShowExpression = true;
  params = adorner.createBannerParams();
  expect(params.expression).toBe(adorner.expressionBanner);

  creator.removeSidebar = true;
  expect(adorner.createBannerParams().expression).toBeUndefined();
  creator.removeSidebar = false;
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  creator.readOnly = true;
  params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression).toBeUndefined();
});
test("Expression question inside a custom component: no banner", (): any => {
  ComponentCollection.Instance.add({
    name: "expressioncomponent",
    questionJSON: { type: "expression", expression: "1 + 1" }
  });
  try {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "expressioncomponent", name: "q1" }] };
    const q1: any = creator.survey.getQuestionByName("q1");
    const inner = q1.contentQuestion;
    expect(inner.getType()).toBe("expression");
    const adorner = new QuestionAdornerViewModel(creator, inner, <any>undefined);
    expect(adorner.isBannerShowing).toBe(false);
  } finally {
    ComponentCollection.Instance.clear();
  }
});
test("Expression question: the banner field is not editable while the sidebar is disabled", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  creator.setSidebarEnabled(false);
  expect(creator.showSidebar).toBe(false);
  const params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression).toBeUndefined();
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.showSidebar).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  creator.setSidebarEnabled(true);
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);
});
test("Expression question: the banner field is not editable when the expression cannot be modified", (): any => {
  const creator = new CreatorTester();
  let expressionReadOnly = true;
  let allowEdit = true;
  creator.onPropertyGetReadOnly.add((_, options) => {
    if (options.property.name === "expression") options.readOnly = expressionReadOnly;
  });
  creator.onElementAllowOperations.add((_, options) => {
    options.allowEdit = allowEdit;
  });
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.createBannerParams().expression).toBeUndefined();

  expressionReadOnly = false;
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  allowEdit = false;
  expect(adorner.createBannerParams().expression).toBeUndefined();
});
test("Expression question: the banner field is not editable when the expression property is invisible or read-only in metadata", (): any => {
  const prop = Serializer.findProperty("expression", "expression");
  const { visible, readOnly } = prop;
  onTestFinished(() => {
    prop.visible = visible;
    prop.readOnly = readOnly;
  });
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  prop.visible = false;
  let params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression).toBeUndefined();
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  prop.visible = true;
  prop.readOnly = true;
  params = adorner.createBannerParams();
  expect(params.text).toBe("1 + 1");
  expect(params.expression).toBeUndefined();
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  prop.readOnly = false;
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);
});
test("Expression question: the banner field follows the expression property's visibleIf and enableIf", (): any => {
  useFakeFocusTimers();
  const prop = Serializer.findProperty("expression", "expression");
  const { visibleIf, enableIf, overridingProperty } = prop;
  onTestFinished(() => {
    prop.visibleIf = visibleIf;
    prop.enableIf = enableIf;
    prop.overridingProperty = overridingProperty;
  });
  let isVisible = true;
  let isEnabled = true;
  let checkedObj: any;
  prop.visibleIf = (obj: any): boolean => { checkedObj = obj; return isVisible; };
  prop.enableIf = (obj: any): boolean => { checkedObj = obj; return isEnabled; };
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "expression", name: "q2", expression: "1 + 1" }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  creator.selectElement(q1);
  const adorner = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);
  expect(checkedObj).toBe(q2);

  isVisible = false;
  expect(adorner.createBannerParams().expression).toBeUndefined();
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  isVisible = true;
  isEnabled = false;
  expect(adorner.createBannerParams().expression).toBeUndefined();
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.selectedElementName).toBe("q1");

  isEnabled = true;
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  // a set overriding property disables the editor in the property grid
  prop.overridingProperty = "readOnly";
  q2.readOnly = true;
  expect(adorner.createBannerParams().expression).toBeUndefined();
  q2.readOnly = false;
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(creator.selectedElementName).toBe("q2");

  // the property became disabled while editing: the typed text is dropped
  typeInExpressionEditor(adorner, "2 + 2");
  isEnabled = false;
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(q2.expression).toBe("1 + 1");
});
test("Expression question: the banner shows an expression stored as a number", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "expression", name: "q1", expression: 5 }] };
  const q1 = creator.survey.getQuestionByName("q1");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.createBannerParams().text).toBe("5");
});
test("Expression question: an adorner moved to another question shows that question's expression", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "expression", name: "q1", expression: "{a} + 1" },
      { type: "expression", name: "q2", expression: "{b} * 2" }
    ]
  };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  const adorner = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  expect(adorner.expressionBannerText).toBe("{a} + 1");
  // A newer adorner owns q1 now, so moving the old one does not detach it from q1
  new QuestionAdornerViewModel(creator, q1, <any>undefined);
  adorner.attachToUI(q2);
  expect(adorner.createBannerParams().text).toBe("{b} * 2");
});

// In-place editing of an Expression question's expression in its banner
function createExpressionAdorner(json: any, name: string = "q1"): { creator: CreatorTester, question: any, adorner: QuestionAdornerViewModel } {
  const creator = new CreatorTester();
  creator.JSON = json;
  const question = creator.survey.getQuestionByName(name);
  const adorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
  return { creator, question, adorner };
}
function typeInExpressionEditor(adorner: QuestionAdornerViewModel, text: string): void {
  adorner.expressionBanner.editor.onInput({ target: { value: text, selectionStart: text.length } });
}
function useFakeFocusTimers(): void {
  // selecting the question starts the focus timers of the creator and the grid: they must not run after the test
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });
}
test("Expression question: clicking the banner field starts the edit mode, a commit makes one undo step", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const changing: Array<string> = [];
  creator.onBeforePropertyChanged.add((_, options) => {
    if (options.propertyName === "expression") changing.push(options.oldValue + " -> " + options.newValue);
  });
  expect(creator.undoRedoManager.canUndo()).toBe(false);
  let params = adorner.createBannerParams();
  expect(params.expression).toBe(adorner.expressionBanner);
  expect(params.expression.editor).toBeFalsy();
  expect(adorner.expressionBanner.isEditing).toBe(false);

  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.isEditing).toBe(true);
  // the element is selected too, without taking the focus
  expect(creator.selectedElementName).toBe("q1");
  const editor = adorner.expressionBanner.editor;
  expect(editor.getType()).toBe("expressionedit");
  expect(editor.editorOwner.obj).toBe(question);
  expect(editor.editorOwner.propertyName).toBe("expression");
  expect(editor.editor.text).toBe("{a} + 1");
  params = adorner.createBannerParams();
  expect(params.expression.editor).toBe(editor);
  // a second start keeps the same editor
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor).toBe(editor);

  typeInExpressionEditor(adorner, "{a} * 2");
  // nothing is written while the user types
  expect(question.expression).toBe("{a} + 1");
  expect(modifiedCount).toBe(0);
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(editor.isDisposed).toBe(true);
  expect(question.expression).toBe("{a} * 2");
  expect(adorner.createBannerParams().text).toBe("{a} * 2");
  expect(modifiedCount).toBe(1);
  expect(changing).toEqual(["{a} + 1 -> {a} * 2"]);

  creator.undo();
  expect(question.expression).toBe("{a} + 1");
  expect(adorner.createBannerParams().text).toBe("{a} + 1");
  expect(creator.undoRedoManager.canUndo()).toBe(false);
});
test("Expression question: the in-place commit takes the value onBeforePropertyChanged sets and skips an unchanged text", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 + 1" }] });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  adorner.expressionBanner.startEditing();
  adorner.expressionBanner.commitEditing();
  expect(modifiedCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);

  creator.onBeforePropertyChanged.add((_, options) => {
    if (options.propertyName === "expression") options.newValue = options.newValue + " + 0";
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("2 + 0");
  expect(modifiedCount).toBe(1);
});
test("Expression question: the in-place editor keeps the \\n escapes of the property grid", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1" }] });
  question.expression = "'a\nb'";
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("'a\\nb'");
  typeInExpressionEditor(adorner, "'c\\td'");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("'c\td'");
});
test("Expression question: Esc cancels the in-place edit with no undo step and no change event", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "1 + 1" }] });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  let changingCount = 0;
  creator.onBeforePropertyChanged.add(() => changingCount++);
  adorner.expressionBanner.startEditing();
  const editor = adorner.expressionBanner.editor;
  typeInExpressionEditor(adorner, "1 + 2");
  let prevented = 0;
  const event = { key: "Escape", preventDefault: () => prevented++, stopPropagation: () => { } };
  expect(adorner.expressionBanner.onEditorKeyDown(event)).toBe(true);
  expect(prevented).toBe(1);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(editor.isDisposed).toBe(true);
  expect(question.expression).toBe("1 + 1");
  expect(adorner.createBannerParams().text).toBe("1 + 1");
  expect(modifiedCount).toBe(0);
  expect(changingCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);

  // the next session starts from the property's value
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("1 + 1");
  // the keys go to the editor while its suggestions are open
  adorner.expressionBanner.editor.onFocus({});
  // a "{" typed after the text opens the list of variables
  typeInExpressionEditor(adorner, "1 + ");
  typeInExpressionEditor(adorner, "1 + {");
  expect(adorner.expressionBanner.editor.editor.isSuggestionsVisible).toBe(true);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Escape" })).toBe(false);
  expect(adorner.expressionBanner.isEditing).toBe(true);
});
test("Expression question: Ctrl+Enter commits the in-place edit, Enter does not", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter" })).toBe(false);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", shiftKey: true })).toBe(false);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", ctrlKey: true })).toBe(true);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("2");

  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Enter", metaKey: true })).toBe(true);
  expect(question.expression).toBe("3");
  expect(adorner.expressionBanner.onEditorKeyDown({ key: "Escape" })).toBe(false);
});
test("Expression question: the in-place edit is committed when the focus leaves the editor", (): any => {
  useFakeFocusTimers();
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const container = document.createElement("div");
  const textarea = document.createElement("textarea");
  const toolbarButton = document.createElement("button");
  container.appendChild(textarea);
  container.appendChild(toolbarButton);
  const outside = document.createElement("button");
  document.body.appendChild(container);
  document.body.appendChild(outside);
  onTestFinished(() => {
    container.remove();
    outside.remove();
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "2");
  // the focus moves within the editor: to its toolbar, a picker or a fix
  adorner.expressionBanner.onEditorFocusOut({ target: textarea, relatedTarget: toolbarButton }, container);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  // an element removed by a redraw loses the focus to nowhere
  const removed = document.createElement("button");
  adorner.expressionBanner.onEditorFocusOut({ target: removed, relatedTarget: null }, container);
  expect(adorner.expressionBanner.isEditing).toBe(true);
  expect(question.expression).toBe("1");

  adorner.expressionBanner.onEditorFocusOut({ target: toolbarButton, relatedTarget: outside }, container);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("2");

  // a click on the page's empty space
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  adorner.expressionBanner.onEditorFocusOut({ target: textarea, relatedTarget: null }, container);
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(question.expression).toBe("3");
});
test("Expression question: an invalid in-place edit is kept, not written, as in the property grid", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({
    elements: [{ type: "text", name: "a" }, { type: "expression", name: "q1", expression: "{a} + 1" }]
  });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const fieldCss = adorner.createBannerParams().expression.fieldCss;
  expect(fieldCss).toContain("svc-expression-banner__field");
  expect(fieldCss).toContain("sd-formbox");
  expect(fieldCss).not.toContain("sd-formbox--error");
  expect(adorner.createBannerParams().expression.textCss).toContain("sd-formbox__input");
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} +");
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  // the property grid's place for the text: its editor shows it too
  expect(question.expression).toBe("{a} + 1");
  expect(question.errored_expression).toBe("{a} +");
  expect(modifiedCount).toBe(0);
  expect(creator.undoRedoManager.canUndo()).toBe(false);
  let params = adorner.createBannerParams();
  expect(params.text).toBe("{a} +");
  expect(params.expression.fieldCss).toContain("sd-formbox--error");
  // the next edit starts from it; nothing typed keeps it
  adorner.expressionBanner.startEditing();
  expect(adorner.expressionBanner.editor.editor.text).toBe("{a} +");
  adorner.expressionBanner.commitEditing();
  expect(question.errored_expression).toBe("{a} +");
  // a valid text is written and drops it
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} + 2");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("{a} + 2");
  expect(question.errored_expression).toBeUndefined();
  params = adorner.createBannerParams();
  expect(params.text).toBe("{a} + 2");
  expect(params.expression.fieldCss).not.toContain("sd-formbox--error");
  expect(modifiedCount).toBe(1);

  // a value set elsewhere replaces the kept text
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "{a} *");
  adorner.expressionBanner.commitEditing();
  expect(question.errored_expression).toBe("{a} *");
  question.expression = "{a} * 3";
  expect(question.errored_expression).toBeUndefined();
  expect(adorner.createBannerParams().text).toBe("{a} * 3");
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");

  // an expression from the JSON: the editor's checks mark it
  question.expression = "{unknown} + 1";
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");
  // unknown variables only with expressionsValidateVariables. The flag is checked again when the
  // expression changes, not on each render.
  creator.expressionsValidateVariables = true;
  question.expression = "{unknown} + 2";
  expect(adorner.createBannerParams().expression.fieldCss).toContain("sd-formbox--error");
});
test("Expression question: the host's onPropertyDisplayCustomError blocks an in-place edit", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const log: Array<string> = [];
  creator.onPropertyDisplayCustomError.add((_, options) => {
    log.push(options.propertyName + ": " + options.value);
    if (options.value === "13") options.error = "Not 13";
  });
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "13");
  adorner.expressionBanner.commitEditing();
  expect(log).toEqual(["expression: 13"]);
  expect(question.expression).toBe("1");
  expect(question.errored_expression).toBe("13");
  expect(adorner.createBannerParams().expression.fieldCss).toContain("sd-formbox--error");
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "12");
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("12");
});
test("Expression question: no in-place edit when the expression cannot be edited", (): any => {
  let expressionReadOnly = true;
  const { creator, adorner } = createExpressionAdorner({ elements: [{ type: "text", name: "q0" }, { type: "expression", name: "q1", expression: "1 + 1" }] });
  creator.onPropertyGetReadOnly.add((_, options) => {
    if (options.property.name === "expression") options.readOnly = expressionReadOnly;
  });
  creator.selectElement(creator.survey.getQuestionByName("q0"));
  useFakeFocusTimers();
  const checkNoEditing = () => {
    const params = adorner.createBannerParams();
    expect(params.expression).toBeFalsy();
    const selected = creator.selectedElement;
    adorner.expressionBanner.startEditing();
    expect(adorner.expressionBanner.isEditing).toBe(false);
    expect(adorner.expressionBanner.editor).toBeFalsy();
    expect(creator.selectedElement).toBe(selected);
  };
  checkNoEditing();
  expressionReadOnly = false;
  creator.readOnly = true;
  checkNoEditing();
  creator.readOnly = false;
  creator.setSidebarEnabled(false);
  checkNoEditing();
  creator.setSidebarEnabled(true);
  expect(adorner.createBannerParams().expression).toBe(adorner.expressionBanner);

  // editing is no longer allowed when the edit is committed: the text is dropped
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "5");
  expressionReadOnly = true;
  adorner.expressionBanner.commitEditing();
  expect(adorner.expressionBanner.isEditing).toBe(false);
  expect(creator.survey.getQuestionByName("q1").expression).toBe("1 + 1");
});
test("Expression question: only one banner is in the edit mode at a time", (): any => {
  useFakeFocusTimers();
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "expression", name: "q1", expression: "1" },
      { type: "expression", name: "q2", expression: "2" }
    ]
  };
  const q1 = creator.survey.getQuestionByName("q1");
  const q2 = creator.survey.getQuestionByName("q2");
  const adorner1 = new QuestionAdornerViewModel(creator, q1, <any>undefined);
  const adorner2 = new QuestionAdornerViewModel(creator, q2, <any>undefined);
  adorner1.expressionBanner.startEditing();
  typeInExpressionEditor(adorner1, "10");
  const editor1 = adorner1.expressionBanner.editor;
  adorner2.expressionBanner.startEditing();
  expect(adorner1.expressionBanner.isEditing).toBe(false);
  expect(editor1.isDisposed).toBe(true);
  expect(q1.expression).toBe("10");
  expect(adorner2.expressionBanner.isEditing).toBe(true);
  expect(creator.selectedElementName).toBe("q2");

  // another creator's banner is not affected
  const { adorner: otherAdorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  otherAdorner.expressionBanner.startEditing();
  expect(adorner2.expressionBanner.isEditing).toBe(true);
  expect(otherAdorner.expressionBanner.isEditing).toBe(true);
  otherAdorner.expressionBanner.cancelEditing();
});
test("Expression question: idle banners create no expression editor engine", (): any => {
  useFakeFocusTimers();
  const creator = new CreatorTester();
  const elements: Array<any> = [];
  for (let i = 1; i <= 20; i++) elements.push({ type: "expression", name: "q" + i, expression: "{q1} + " + i });
  creator.JSON = { elements: elements };
  const engineSpy = vi.spyOn(ExpressionEditorModel.prototype, "resetText");
  onTestFinished(() => engineSpy.mockRestore());
  const adorners = creator.survey.getAllQuestions().map(q => new QuestionAdornerViewModel(creator, q, <any>undefined));
  adorners.forEach(a => {
    const params = a.createBannerParams();
    expect(params.expression).toBe(a.expressionBanner);
    expect(params.expression.editor).toBeFalsy();
  });
  expect(engineSpy).not.toHaveBeenCalled();
  adorners[3].expressionBanner.startEditing();
  expect(adorners[3].expressionBanner.editor.editor).toBeTruthy();
  expect(engineSpy).toHaveBeenCalledTimes(1);
  expect(adorners.filter(a => !!a.expressionBanner.editor).length).toBe(1);
});
test("Expression question: detaching the adorner while editing disposes of the editor and keeps the committed value", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  const banner = adorner.expressionBanner;
  banner.startEditing();
  const editor = banner.editor;
  const engine = editor.editor;
  typeInExpressionEditor(adorner, "2");
  adorner.detachFromUI();
  // the banner goes with the question
  expect(adorner.expressionBanner).toBeUndefined();
  expect(banner.isEditing).toBe(false);
  expect(banner.isDisposed).toBe(true);
  expect(editor.isDisposed).toBe(true);
  expect(engine.isDisposed).toBe(true);
  expect(question.expression).toBe("1");
  expect(modifiedCount).toBe(0);

  // a newer adorner of the question: the old one is moved to another question
  const adorner2 = new QuestionAdornerViewModel(creator, question, <any>undefined);
  const banner2 = adorner2.expressionBanner;
  banner2.startEditing();
  const editor2 = banner2.editor;
  new QuestionAdornerViewModel(creator, question, <any>undefined);
  creator.JSON = { elements: [{ type: "expression", name: "q2", expression: "5" }] };
  adorner2.attachToUI(creator.survey.getQuestionByName("q2"));
  expect(editor2.isDisposed).toBe(true);
  expect(banner2.isDisposed).toBe(true);
  expect(adorner2.expressionBanner).not.toBe(banner2);
  expect(adorner2.expressionBanner.isEditing).toBe(false);
  // the creator's slot is free for another banner
  adorner2.expressionBanner.startEditing();
  expect(adorner2.expressionBanner.editor.editor.text).toBe("5");
  const banner3 = adorner2.expressionBanner;
  adorner2.dispose();
  expect(banner3.isEditing).toBe(false);
  expect(banner3.isDisposed).toBe(true);
  expect(adorner2.expressionBanner).toBeUndefined();
});
test("Expression question: a double-click inside the banner doesn't collapse the question", (): any => {
  const { adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  const content = document.createElement("div");
  content.className = "svc-question__content";
  const banner = document.createElement("div");
  banner.className = "svc-carry-forward-panel";
  const textarea = document.createElement("textarea");
  banner.appendChild(textarea);
  content.appendChild(banner);
  const collapsed = adorner.collapsed;
  adorner.dblclick({ target: textarea, stopPropagation: () => { } });
  expect(adorner.collapsed).toBe(collapsed);
  adorner.dblclick({ target: banner, stopPropagation: () => { } });
  expect(adorner.collapsed).toBe(collapsed);
});
test("Expression question: the creator's shortcuts skip the keys of the in-place editor's textarea", (): any => {
  const { creator, question } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  creator.selectElement(question);
  const textarea = document.createElement("textarea");
  const executed: Array<string> = [];
  ["delete", "undo", "redo"].forEach(name => {
    const shortcut = creator["shortcuts"][name];
    expect(shortcut).toBeTruthy();
    const execute = shortcut.execute;
    shortcut.execute = (...args: any[]) => { executed.push(name); };
    onTestFinished(() => { shortcut.execute = execute; });
  });
  const keys = [
    { keyCode: 46 }, { keyCode: 27 }, { keyCode: 13 }, { keyCode: 37 }, { keyCode: 40 },
    { keyCode: 90, ctrlKey: true }, { keyCode: 89, ctrlKey: true }, { keyCode: 90, metaKey: true }
  ];
  keys.forEach(key => creator["onKeyDownHandler"](<any>{ ...key, target: textarea }));
  expect(executed).toEqual([]);
  expect(creator.survey.getQuestionByName("q1")).toBe(question);
  // the same keys on a non-text element run the shortcuts
  creator["onKeyDownHandler"](<any>{ keyCode: 46, target: document.createElement("div") });
  expect(executed).toEqual(["delete"]);
});
test("Expression question: an in-place session with nothing typed keeps a value set meanwhile", (): any => {
  useFakeFocusTimers();
  const { creator, question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1" }] });
  adorner.expressionBanner.startEditing();
  // a collaborator or code changes the value while the editor is open
  question.expression = "2";
  let modifiedCount = 0;
  creator.onModified.add(() => modifiedCount++);
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("2");
  expect(modifiedCount).toBe(0);
  // text typed in the session is written
  adorner.expressionBanner.startEditing();
  typeInExpressionEditor(adorner, "3");
  question.expression = "4";
  adorner.expressionBanner.commitEditing();
  expect(question.expression).toBe("3");
});
test("Expression question: the banner field's problem flag is checked when the expression changes, not on each render", (): any => {
  const { question, adorner } = createExpressionAdorner({ elements: [{ type: "expression", name: "q1", expression: "1 +" }] });
  const spy = vi.spyOn(question, "validateExpression");
  onTestFinished(() => spy.mockRestore());
  // the renderer reads the field's classes on each render
  adorner.createBannerParams().expression.fieldCss;
  adorner.createBannerParams().expression.fieldCss;
  adorner.createBannerParams().expression.fieldCss;
  expect(spy).toHaveBeenCalledTimes(1);
  question.expression = "1 + 2";
  expect(adorner.createBannerParams().expression.fieldCss).not.toContain("sd-formbox--error");
  expect(spy).toHaveBeenCalledTimes(2);
  expect(adorner.createBannerParams().expression.textId).toBe(question.id + "_expression_banner");
});
