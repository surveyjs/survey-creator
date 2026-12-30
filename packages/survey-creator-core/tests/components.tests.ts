import {
  Base, ImageItemValue, ItemValue, QuestionCheckboxModel, JsonObjectProperty,
  QuestionImageModel, QuestionImagePickerModel, QuestionRatingModel, SurveyModel,
  QuestionDropdownModel,
  QuestionRadiogroupModel,
  QuestionRankingModel,
  QuestionTagboxModel,
  ChoiceItem
} from "survey-core";
import { ImageItemValueWrapperViewModel } from "../src/components/image-item-value";
import { ItemValueWrapperViewModel } from "../src/components/item-value";
import { QuestionImageAdornerViewModel } from "../src/components/question-image";
import { QuestionRatingAdornerViewModel } from "../src/components/question-rating";
import { CreatorTester } from "./creator-tester";
import { LogoImageViewModel } from "../src/components/header/logo-image";
import { imageMimeTypes } from "../src/utils/utils";
import { calculateDragOverLocation } from "../src/dragdrop-survey-elements";
import { DropIndicatorPosition } from "../src/drag-drop-enums";
import { QuestionAdornerViewModel } from "../src/components/question";
import { ExpandCollapseManager } from "../src/expand-collapse-manager";

beforeEach(() => { });

test("item value isNew isDraggable allowRemove", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const allChoices = question.visibleChoices;
  expect(allChoices.length).toEqual(7);

  const firstItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[1]
  );
  const itemNoneAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[6]
  );
  const selectAllItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[0]
  );

  expect(firstItemAdorner.isNew).toBeFalsy();
  expect(firstItemAdorner.allowAdd).toBeFalsy();
  expect(firstItemAdorner.isDraggable).toBeTruthy();
  expect(firstItemAdorner.allowRemove).toBeTruthy();

  expect(itemNoneAdorner.isNew).toBeTruthy();
  expect(itemNoneAdorner.allowAdd).toBeTruthy();
  expect(itemNoneAdorner.isDraggable).toBeFalsy();
  expect(itemNoneAdorner.allowRemove).toBeFalsy();

  expect(selectAllItemAdorner.isNew).toBeTruthy();
  expect(selectAllItemAdorner.allowAdd).toBeTruthy();
  expect(selectAllItemAdorner.isDraggable).toBeFalsy();
  expect(selectAllItemAdorner.allowRemove).toBeFalsy();

  question.showSelectAllItem = true;
  expect(selectAllItemAdorner.isNew).toBeFalsy();
  expect(selectAllItemAdorner.allowAdd).toBeFalsy();
  expect(selectAllItemAdorner.isDraggable).toBeFalsy();
  expect(selectAllItemAdorner.allowRemove).toBeTruthy();

  creator.readOnly = true;
  expect(firstItemAdorner.allowAdd).toBeFalsy();
  expect(firstItemAdorner.isDraggable).toBeFalsy();
  expect(firstItemAdorner.allowRemove).toBeFalsy();

  expect(itemNoneAdorner.allowAdd).toBeFalsy();
  expect(itemNoneAdorner.isDraggable).toBeFalsy();
  expect(itemNoneAdorner.allowRemove).toBeFalsy();

  firstItemAdorner.dispose();
  itemNoneAdorner.dispose();
  selectAllItemAdorner.dispose();
});

test("item value root css classes follow the choice decorator", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "checkbox", name: "q1", choices: [1, 2] },
      { type: "radiogroup", name: "q2", choices: [1] },
      { type: "dropdown", name: "q3", choices: [1] },
      { type: "tagbox", name: "q4", choices: [1] },
      { type: "ranking", name: "q5", choices: [1] },
      { type: "ranking", name: "q6", choices: [1], rankDropdownEnabled: true },
      { type: "ranking", name: "q7", choices: [1, 2], selectToRankEnabled: true, rankDropdownEnabled: true }
    ]
  };

  const checkbox = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const radio = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q2");
  const dropdown = <QuestionDropdownModel>creator.survey.getQuestionByName("q3");
  const tagbox = <QuestionTagboxModel>creator.survey.getQuestionByName("q4");
  const ranking = <QuestionRankingModel>creator.survey.getQuestionByName("q5");
  const rankingDropdown = <QuestionRankingModel>creator.survey.getQuestionByName("q6");
  const selectToRank = <QuestionRankingModel>creator.survey.getQuestionByName("q7");

  const checkboxAdorner = new ItemValueWrapperViewModel(creator, checkbox, checkbox.choices[0]);
  const checkboxNewAdorner = new ItemValueWrapperViewModel(creator, checkbox, checkbox.newItem);
  const radioAdorner = new ItemValueWrapperViewModel(creator, radio, radio.choices[0]);
  const dropdownAdorner = new ItemValueWrapperViewModel(creator, dropdown, dropdown.choices[0]);
  const tagboxAdorner = new ItemValueWrapperViewModel(creator, tagbox, tagbox.choices[0]);
  const rankingAdorner = new ItemValueWrapperViewModel(creator, ranking, ranking.choices[0]);
  const rankingDropdownAdorner = new ItemValueWrapperViewModel(creator, rankingDropdown, rankingDropdown.choices[0]);
  selectToRank.value = [1];
  const rankedAdorner = new ItemValueWrapperViewModel(creator, selectToRank, selectToRank.choices[0]);
  const unrankedAdorner = new ItemValueWrapperViewModel(creator, selectToRank, selectToRank.choices[1]);

  expect(checkboxAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--actions");
  expect(checkboxNewAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--new svc-item-value--actions");
  expect(radioAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--radio svc-item-value--actions");
  expect(dropdownAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--radio svc-item-value--actions");
  expect(tagboxAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--actions");
  expect(rankingAdorner.getRootCss()).toBe("svc-item-value-wrapper svc-item-value--ranking svc-item-value--actions");
  expect(rankingDropdownAdorner.getRootCss()).toBe(
    "svc-item-value-wrapper svc-item-value--ranking svc-item-value--rank-dropdown svc-item-value--actions"
  );
  expect(rankedAdorner.getRootCss()).toContain("svc-item-value--rank-dropdown");
  expect(unrankedAdorner.getRootCss()).not.toContain("svc-item-value--rank-dropdown");
  expect(unrankedAdorner.getRootCss()).toContain("svc-item-value--ranking");

  creator.readOnly = true;
  expect(checkboxAdorner.getRootCss()).toBe("svc-item-value-wrapper");

  checkboxAdorner.dispose();
  checkboxNewAdorner.dispose();
  radioAdorner.dispose();
  dropdownAdorner.dispose();
  tagboxAdorner.dispose();
  rankingAdorner.dispose();
  rankingDropdownAdorner.dispose();
  rankedAdorner.dispose();
  unrankedAdorner.dispose();
});

test("item hasNone, hasOther, hasSelectAll change trigger updateIsNew and behave like on click add/remove", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const noneItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.noneItem
  );
  const selectAllItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.selectAllItem
  );
  const otherItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.otherItem
  );

  expect(selectAllItemAdorner.isNew).toBeTruthy();
  expect(selectAllItemAdorner.allowAdd).toBeTruthy();
  expect(selectAllItemAdorner.allowRemove).toBeFalsy();

  question.hasSelectAll = true;
  expect(selectAllItemAdorner.isNew).toBeFalsy();
  expect(selectAllItemAdorner.allowAdd).toBeFalsy();
  expect(selectAllItemAdorner.allowRemove).toBeTruthy();

  expect(otherItemAdorner.isNew).toBeTruthy();
  expect(otherItemAdorner.allowAdd).toBeTruthy();
  expect(otherItemAdorner.allowRemove).toBeFalsy();

  question.hasOther = true;
  expect(otherItemAdorner.isNew).toBeFalsy();
  expect(otherItemAdorner.allowAdd).toBeFalsy();
  expect(otherItemAdorner.allowRemove).toBeTruthy();

  expect(noneItemAdorner.isNew).toBeTruthy();
  expect(noneItemAdorner.allowAdd).toBeTruthy();
  expect(noneItemAdorner.allowRemove).toBeFalsy();

  question.hasNone = true;
  expect(noneItemAdorner.isNew).toBeFalsy();
  expect(noneItemAdorner.allowAdd).toBeFalsy();
  expect(noneItemAdorner.allowRemove).toBeTruthy();
});
test("Allow remove for choices and generated choices", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "dropdown", name: "q1", choices: [1, 2, "item4"], choicesMin: 3, choicesMax: 10 }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const choiceItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.choices[0]
  );
  const generatedItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.visibleChoices[4]
  );
  expect(choiceItemAdorner.item.value).toBe(1);
  expect(choiceItemAdorner.isNew).toBeFalsy();
  expect(choiceItemAdorner.allowAdd).toBeFalsy();
  expect(choiceItemAdorner.allowRemove).toBeTruthy();

  expect(generatedItemAdorner.item.value).toBe(4);
  expect(generatedItemAdorner.isNew).toBeFalsy();
  expect(generatedItemAdorner.allowAdd).toBeFalsy();
  expect(generatedItemAdorner.allowRemove).toBeFalsy();
});
test("Allow remove for choices with value equals to 0, Bug#5500", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "dropdown", name: "q1", choices: [0, 1, 2] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const choiceItem1Adorner = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  const choiceItem2Adorner = new ItemValueWrapperViewModel(creator, question, question.choices[1]);
  const choiceItem3Adorner = new ItemValueWrapperViewModel(creator, question, question.choices[2]);
  expect(choiceItem1Adorner.item.value).toBe(0);
  expect(choiceItem1Adorner.isNew).toBeFalsy();
  expect(choiceItem1Adorner.allowAdd).toBeFalsy();
  expect(choiceItem1Adorner.allowRemove).toBeTruthy();

  expect(choiceItem2Adorner.item.value).toBe(1);
  expect(choiceItem2Adorner.isNew).toBeFalsy();
  expect(choiceItem2Adorner.allowAdd).toBeFalsy();
  expect(choiceItem2Adorner.allowRemove).toBeTruthy();

  expect(choiceItem3Adorner.item.value).toBe(2);
  expect(choiceItem3Adorner.isNew).toBeFalsy();
  expect(choiceItem3Adorner.allowAdd).toBeFalsy();
  expect(choiceItem3Adorner.allowRemove).toBeTruthy();

});

test("item value allowRemove on events", () => {
  const creator = new CreatorTester();

  creator.onCollectionItemAllowOperations.add(function (sender, options) {
    //console.log(options.obj, options, sender);
    if (options.item && options.collection[1] == options.item) {
      options.allowDelete = false;
    }
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const allChoices = question.visibleChoices;
  expect(allChoices.length).toEqual(7);

  const firstItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[1]
  );
  const secondItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[2]
  );

  expect(firstItemAdorner.allowRemove).toBeFalsy();
  expect(secondItemAdorner.allowRemove).toBeTruthy();
});

test("item value operations follow a change of the question permissions", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onElementAllowOperations.add((sender, options) => {
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const itemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.newItem);
  expect(itemAdorner.allowRemove).toBeTruthy();
  expect(itemAdorner.isDraggable).toBeTruthy();
  expect(newItemAdorner.allowAdd).toBeTruthy();

  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(itemAdorner.allowRemove).toBeFalsy();
  expect(itemAdorner.isDraggable).toBeFalsy();
  expect(newItemAdorner.allowAdd).toBeFalsy();

  readOnly = false;
  creator.notifyPermissionsChanged();
  expect(itemAdorner.allowRemove).toBeTruthy();
  expect(itemAdorner.isDraggable).toBeTruthy();
  expect(newItemAdorner.allowAdd).toBeTruthy();

  itemAdorner.dispose();
  newItemAdorner.dispose();
});

test("item value operations follow a change of the collection item permissions", () => {
  const creator = new CreatorTester();
  let veto: { allowDelete?: boolean, allowDrag?: boolean } = { allowDelete: false, allowDrag: false };
  creator.onCollectionItemAllowOperations.add((sender, options) => {
    if ((<any>options.item).value !== 2) return;
    if (veto.allowDelete === false) options.allowDelete = false;
    if (veto.allowDrag === false) options.allowDrag = false;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  // Rendered while the item is vetoed.
  const vetoed = new ItemValueWrapperViewModel(creator, question, question.choices[1]);
  const free = new ItemValueWrapperViewModel(creator, question, question.choices[2]);
  expect(vetoed.allowRemove).toBeFalsy();
  expect(vetoed.isDraggable).toBeFalsy();
  expect(free.allowRemove).toBeTruthy();
  expect(free.isDraggable).toBeTruthy();

  veto = {};
  creator.notifyPermissionsChanged();
  expect(vetoed.allowRemove).toBeTruthy();
  expect(vetoed.isDraggable).toBeTruthy();

  // Reordering is vetoed on its own: the item can still be removed.
  veto = { allowDrag: false };
  creator.notifyPermissionsChanged();
  expect(vetoed.allowRemove).toBeTruthy();
  expect(vetoed.isDraggable).toBeFalsy();

  vetoed.dispose();
  free.dispose();
});

test("a disposed item value adorner stops following the permissions", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  let calls = 0;
  creator.onElementAllowOperations.add((sender, options) => {
    calls++;
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const itemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  itemAdorner.dispose();
  calls = 0;
  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(calls).toBe(0);
});

test("image item actions follow a change of the question permissions", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onElementAllowOperations.add((sender, options) => {
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [
      { value: "a", imageLink: "a.png" }, { value: "b", imageLink: "b.png" }
    ] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const itemsRoot = { getElementsByClassName: () => [{}] } as any;
  const itemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.choices[0], undefined, itemsRoot);
  const newItemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.newItem, undefined, itemsRoot);
  const actions = itemAdorner.topActionsContainer;
  const visibility = () => ["drag", "choose", "remove"].map((id) => actions.getActionById(id).visible);
  let chooserCalls = 0;
  creator.onOpenFileChooser.add(() => chooserCalls++);
  let uploads = 0;
  creator.onUploadFile.add((sender, options) => {
    uploads++;
    options.callback("success", "c.png");
  });
  expect(visibility()).toEqual([true, true, true]);

  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(visibility()).toEqual([false, false, false]);
  itemAdorner.chooseFile(itemAdorner);
  newItemAdorner.uploadFiles([{}]);
  expect(question.choices).toHaveLength(2);
  expect(chooserCalls).toBe(0);
  expect(uploads).toBe(0);

  readOnly = false;
  creator.notifyPermissionsChanged();
  expect(visibility()).toEqual([true, true, true]);

  itemAdorner.dispose();
  newItemAdorner.dispose();
});

test("a new image choice refused while the choices are locked does not affect the next upload", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onElementAllowOperations.add((sender, options) => {
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [{ value: "a", imageLink: "a.png" }] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const itemsRoot = { getElementsByClassName: () => [{}] } as any;
  const newItemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.newItem, undefined, itemsRoot);
  // The lock arrives while the file dialog is open.
  creator.onOpenFileChooser.add((sender, options) => {
    readOnly = true;
    creator.notifyPermissionsChanged();
    options.callback([{}]);
  });
  creator.onUploadFile.add((sender, options) => options.callback("success", "c.png"));
  let addedEvents = 0;
  creator.onItemValueAdded.add(() => addedEvents++);
  newItemAdorner.chooseNewFile(newItemAdorner);
  expect(question.choices).toHaveLength(1);

  readOnly = false;
  creator.notifyPermissionsChanged();
  // A file dropped on the new item adds a choice without the event.
  newItemAdorner.uploadFiles([{}]);
  expect(question.choices).toHaveLength(2);
  expect(addedEvents).toBe(0);
  newItemAdorner.dispose();
});

test("item value allowAdd on events", () => {
  const creator = new CreatorTester();

  creator.onCollectionItemAllowOperations.add(function (sender, options) {
    const q = <QuestionCheckboxModel>options.element;
    if (q && q.selectAllItem == options.item) {
      options.allowAdd = true;
    }
    if (q && q.noneItem == options.item) {
      options.allowAdd = true;
    }
    if (q && q.otherItem == options.item) {
      options.allowAdd = false;
    }
    if (q && q.newItem == options.item) {
      options.allowAdd = false;
    }
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const allChoices = question.visibleChoices;
  expect(allChoices.length).toEqual(7);

  const selectAllAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.selectAllItem
  );
  const noneAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.noneItem
  );
  const otherAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.otherItem
  );
  const newAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    question.newItem
  );

  expect(selectAllAdorner.allowAdd).toBeTruthy();
  expect(noneAdorner.allowAdd).toBeTruthy();
  expect(otherAdorner.allowAdd).toBeFalsy();
  expect(newAdorner.allowAdd).toBeFalsy();
  expect(newAdorner.item.isVisible).toBeFalsy();
});

test("item value no pointer down on new or editable", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const allChoices = question.visibleChoices;
  let log = "";

  const firstItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[1]
  );
  firstItemAdorner["dragOrClickHelper"].onPointerDown = () => log += "->onPointerDown_1";

  const itemNoneAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[6]
  );
  itemNoneAdorner["dragOrClickHelper"].onPointerDown = () => log += "->onPointerDown_None";

  const div = document.createElement("div");
  div.setAttribute("contenteditable", "true");
  let fakePointerDownEvent: any = { target: div };

  firstItemAdorner.onPointerDown(fakePointerDownEvent);
  expect(log).toEqual("");

  div.setAttribute("contenteditable", "false");
  firstItemAdorner.onPointerDown(fakePointerDownEvent);
  expect(log).toEqual("->onPointerDown_1");
  itemNoneAdorner.onPointerDown(fakePointerDownEvent);
  expect(log).toEqual("->onPointerDown_1");
});
test("item value: a choice is dragged from any place of its row except its text and its buttons", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }] };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const adorner = new ItemValueWrapperViewModel(creator, question, question.visibleChoices[1]);
  let log = "";
  adorner["dragOrClickHelper"].onPointerDown = () => log += "->drag";

  const row = document.createElement("div");
  row.innerHTML = "<button class='svc-item-value-controls__remove'><svg><use></use></svg></button><span class='label'><span contenteditable='true'>2</span></span><span class='empty'></span>";
  const down = (selector: string) => adorner.onPointerDown(<any>{ target: row.querySelector(selector) });

  down(".empty");
  expect(log, "an empty place of the row").toEqual("->drag");
  down(".label");
  expect(log, "the label around the text").toEqual("->drag->drag");
  down("[contenteditable]");
  expect(log, "the text").toEqual("->drag->drag");
  down("button");
  expect(log, "a button").toEqual("->drag->drag");
  down("use");
  expect(log, "the icon inside a button").toEqual("->drag->drag");
});
test("item value no pointer down on None, Select All items", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const allChoices = question.visibleChoices;
  expect(allChoices).toHaveLength(3 + 3 + 1);
  const selectAllItemAdorner = new ItemValueWrapperViewModel(creator, question, allChoices[0]);
  const firstItemAdorner = new ItemValueWrapperViewModel(creator, question, allChoices[1]);
  const itemNoneAdorner = new ItemValueWrapperViewModel(creator, question, allChoices[6]);
  expect(selectAllItemAdorner.canBeDragged).toBeFalsy();
  expect(firstItemAdorner.canBeDragged).toBeTruthy();
  expect(itemNoneAdorner.canBeDragged).toBeFalsy();
});

test("item value allowAdd isDraggable allowRemove on events", () => {
  const creator = new CreatorTester();

  creator.onCollectionItemAllowOperations.add(function (sender, options) {
    //console.log(options.obj, options, sender);
    if (options.item && options.collection[1] == options.item) {
      options.allowDelete = false;
    }
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];

  const allChoices = question.visibleChoices;
  expect(allChoices.length).toEqual(7);

  const firstItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[1]
  );
  const secondItemAdorner = new ItemValueWrapperViewModel(
    creator,
    question,
    allChoices[2]
  );

  expect(firstItemAdorner.allowRemove).toBeFalsy();
  expect(secondItemAdorner.allowRemove).toBeTruthy();
});

test("item value adorner and newItem value", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.newItem);
  expect(question.newItem.value).toEqual(4);
  question.choices.push(new ItemValue(4));
  expect(question.newItem.value).toEqual(5);
  question.choices.splice(2, 2);
  expect(question.newItem.value).toEqual(3);
  question.choices = [];
  expect(question.newItem.value).toEqual("Item 1");
});
test("item value add/remove actions have aria-label with the item text, Bug#8154", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", { value: "Item 2", text: "Second" }] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const itemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[1]);
  const noneAdorner = new ItemValueWrapperViewModel(creator, question, question.noneItem);
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.newItem);
  expect(itemAdorner.removeAction.ariaLabel).toBe("Remove Second");
  expect(itemAdorner.removeAction.title).toBe("Click to remove the item...");
  expect(noneAdorner.addAction.ariaLabel).toBe("Add None");
  expect(newItemAdorner.addAction.ariaLabel).toBe("Add Item 3");
  question.choices.push(new ItemValue("Item 3"));
  expect(newItemAdorner.addAction.ariaLabel).toBe("Add Item 4");

  question.choices[1].text = "Renamed";
  expect(itemAdorner.removeAction.ariaLabel).toBe("Remove Renamed");
  question.noneText = "Nothing";
  expect(noneAdorner.addAction.ariaLabel).toBe("Add Nothing");
  question.showNoneItem = true;
  expect(noneAdorner.removeAction.ariaLabel).toBe("Remove Nothing");

  noneAdorner.dispose();
  question.noneText = "Disposed";
  expect(noneAdorner.removeAction.ariaLabel).toBe("Remove Nothing");

  const otherAdorner = new ItemValueWrapperViewModel(creator, question, question.otherItem);
  const selectAllAdorner = new ItemValueWrapperViewModel(creator, question, question.selectAllItem);
  expect(otherAdorner.addAction.ariaLabel).toBe("Add Other (describe)");
  expect(selectAllAdorner.addAction.ariaLabel).toBe("Add Select All");
  question.otherText = "Something else";
  question.selectAllText = "Everything";
  expect(otherAdorner.addAction.ariaLabel).toBe("Add Something else");
  expect(selectAllAdorner.addAction.ariaLabel).toBe("Add Everything");

  const emptyItem = new ChoiceItem("");
  question.choices.push(emptyItem);
  const emptyItemAdorner = new ItemValueWrapperViewModel(creator, question, emptyItem);
  expect(emptyItemAdorner.removeAction.ariaLabel).toBeFalsy();
  expect(emptyItemAdorner.removeAction.title).toBe("Click to remove the item...");
});
test("item value expand panel action has aria-label with the item text, Bug#8154", () => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 2;
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [{ value: 1, text: "First" }] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const itemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  expect(itemAdorner.expandPanelAction.ariaLabel).toBe("Expand nested choices of First");
  itemAdorner.togglePanel();
  expect(itemAdorner.expandPanelAction.ariaLabel).toBe("Collapse nested choices of First");
});

test("placeholder choices are hidden while the question choices cannot be modified", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onPropertyGetReadOnly.add((sender, options) => {
    if (readOnly && options.propertyName === "choices") options.readOnly = true;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3], showOtherItem: true }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const questionAdorner = new QuestionAdornerViewModel(creator, question, undefined as any);
  const placeholders = [question.newItem, question.noneItem, question.selectAllItem];
  const allVisible = question.visibleChoices.length;
  placeholders.forEach((item) => expect(question.visibleChoices).toContain(item));

  // The visible choices are recalculated when the choices change; a caller
  // that changes the permissions recalculates them itself.
  readOnly = true;
  question["onVisibleChoicesChanged"]();
  placeholders.forEach((item) => expect(question.visibleChoices).not.toContain(item));
  expect(question.visibleChoices).toContain(question.otherItem);
  expect(question.visibleChoices).toContain(question.choices[0]);

  readOnly = false;
  question["onVisibleChoicesChanged"]();
  expect(question.visibleChoices).toHaveLength(allVisible);

  questionAdorner.dispose();
});

test("placeholder choices follow the creator's permissions revision", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onPropertyGetReadOnly.add((sender, options) => {
    if (readOnly && options.propertyName === "choices") options.readOnly = true;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const questionAdorner = new QuestionAdornerViewModel(creator, question, undefined as any);
  const placeholders = [question.newItem, question.noneItem, question.selectAllItem];
  const recalculation = vi.spyOn(<any>question, "onVisibleChoicesChanged");

  // Recalculated only when the answer differs from the rendered one.
  creator.notifyPermissionsChanged();
  expect(recalculation).not.toHaveBeenCalled();

  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(recalculation).toHaveBeenCalledTimes(1);
  placeholders.forEach((item) => expect(question.visibleChoices).not.toContain(item));

  readOnly = false;
  creator.notifyPermissionsChanged();
  placeholders.forEach((item) => expect(question.visibleChoices).toContain(item));

  questionAdorner.dispose();
  recalculation.mockClear();
  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(recalculation).not.toHaveBeenCalled();
});

test("a question adorner of a replaced survey stops following the permissions", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: [1, 2] }] };
  const adorner = new QuestionAdornerViewModel(creator, creator.survey.getAllQuestions()[0], undefined as any);
  // The old survey is disposed before the UI detaches its adorners.
  creator.JSON = { elements: [{ type: "text", name: "q2" }] };
  adorner.dispose();
  expect(() => creator.notifyPermissionsChanged()).not.toThrow();
});

test("a question adorner displaced by a newer one stops following the permissions", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onPropertyGetReadOnly.add((sender, options) => {
    if (readOnly && options.propertyName === "choices") options.readOnly = true;
  });
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: [1, 2] }] };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  // A re-render creates the new adorner before the old one is unmounted.
  const first = new QuestionAdornerViewModel(creator, question, undefined as any);
  const second = new QuestionAdornerViewModel(creator, question, undefined as any);
  first.dispose();
  readOnly = true;
  expect(() => creator.notifyPermissionsChanged()).not.toThrow();
  expect(question.visibleChoices).not.toContain(question.newItem);
  readOnly = false;
  creator.notifyPermissionsChanged();
  expect(question.visibleChoices).toContain(question.newItem);
  second.dispose();
});

test("notifyPermissionsChanged fires onPermissionsChanged", () => {
  const creator = new CreatorTester();
  let calls = 0;
  creator.onPermissionsChanged.add(() => calls++);
  creator.notifyPermissionsChanged();
  expect(calls).toBe(1);
});

test("item value and question adorners stop listening to onPermissionsChanged when released", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: [1, 2] }] };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const listeners = creator.onPermissionsChanged.length;
  const row = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  const adorner = new QuestionAdornerViewModel(creator, question, undefined as any);
  expect(creator.onPermissionsChanged.length).toBe(listeners + 2);
  row.dispose();
  expect(creator.onPermissionsChanged.length).toBe(listeners + 1);
  adorner.detachFromUI();
  expect(creator.onPermissionsChanged.length).toBe(listeners);
  adorner.dispose();
});

test("a permissions notification does not change the creator's own properties", () => {
  // The creator's root component re-renders on any of its properties.
  const creator = new CreatorTester();
  const changed: Array<string> = [];
  creator.onPropertyChanged.add((sender, options) => changed.push(options.name));
  creator.notifyPermissionsChanged();
  expect(changed).toEqual([]);
});

test("placeholder choices follow a recalculation the question makes on its own", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onPropertyGetReadOnly.add((sender, options) => {
    if (readOnly && options.propertyName === "choices") options.readOnly = true;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const questionAdorner = new QuestionAdornerViewModel(creator, question, undefined as any);

  // The question recalculates its visible choices (here: on a choices
  // change) with the answer of the moment, before the host notifies.
  readOnly = true;
  question.choices.push(new ItemValue(4));
  expect(question.visibleChoices).not.toContain(question.newItem);

  readOnly = false;
  creator.notifyPermissionsChanged();
  expect(question.visibleChoices).toContain(question.newItem);

  questionAdorner.dispose();
});

test("rating rate value actions follow the creator's permissions revision", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onElementAllowOperations.add((sender, options) => {
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "rating", name: "q1" }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];
  const ratingAdorner = new QuestionRatingAdornerViewModel(creator, question, <any>{});
  const actions = ratingAdorner.rateActionsContainer;
  const visibility = () => ["remove", "add"].map((id) => actions.getActionById(id).visible);
  expect(visibility()).toEqual([true, true]);

  readOnly = true;
  creator.notifyPermissionsChanged();
  expect(visibility()).toEqual([false, false]);

  readOnly = false;
  creator.notifyPermissionsChanged();
  expect(visibility()).toEqual([true, true]);
  ratingAdorner.dispose();
});

test("a disposed rating adorner stops listening to onPermissionsChanged", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "rating", name: "q1" }] };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];
  const listeners = creator.onPermissionsChanged.length;
  const ratingAdorner = new QuestionRatingAdornerViewModel(creator, question, <any>{});
  expect(creator.onPermissionsChanged.length).toBe(listeners + 1);
  ratingAdorner.dispose();
  expect(creator.onPermissionsChanged.length).toBe(listeners);
});

test("QuestionRatingAdornerViewModel read only mode", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "rating", name: "q1" }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );

  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();

  creator.readOnly = true;

  expect(ratingAdorner.allowAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeFalsy();
});

test("QuestionImageAdornerViewModel read only mode", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];

  const imageAdorner = new QuestionImageAdornerViewModel(
    creator,
    question,
    <any>{},
    null
  );

  expect(imageAdorner.allowEdit).toBeTruthy();

  creator.readOnly = true;

  expect(imageAdorner.allowEdit).toBeFalsy();
});

test("QuestionImageAdornerViewModel read only mode on events", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];

  const imageAdorner = new QuestionImageAdornerViewModel(
    creator,
    question,
    <any>{},
    null
  );

  expect(imageAdorner.allowEdit).toBeTruthy();
  expect(imageAdorner.filePresentationModel.renderedInputReadOnly).toBeFalsy();

  creator.onElementAllowOperations.add((sender, options) => {
    if (options.element.name == "q1") options.allowEdit = false;
  });

  const imageAdornerRO = new QuestionImageAdornerViewModel(
    creator,
    question,
    <any>{},
    null
  );
  expect(imageAdornerRO.allowEdit).toBeFalsy();
  expect(imageAdornerRO.filePresentationModel.isInputReadOnly).toBeTruthy();
});

test("QuestionImageAdornerViewModel file input follows a change of the question permissions", () => {
  const creator = new CreatorTester();
  let readOnly = false;
  creator.onElementAllowOperations.add((sender, options) => {
    if (readOnly) options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, <any>{}, null);
  const chooseAction = imageAdorner.imageActionsContainer.getActionById("choose");
  expect(imageAdorner.filePresentationModel.isInputReadOnly).toBeFalsy();
  expect(chooseAction.visible).toBeTruthy();

  readOnly = true;
  imageAdorner["updateActionsProperties"]();
  expect(imageAdorner.filePresentationModel.isInputReadOnly).toBeTruthy();
  expect(chooseAction.visible).toBeFalsy();

  readOnly = false;
  imageAdorner["updateActionsProperties"]();
  expect(imageAdorner.filePresentationModel.isInputReadOnly).toBeFalsy();
  expect(chooseAction.visible).toBeTruthy();

  imageAdorner.dispose();
});

test("QuestionImageAdornerViewModel acceptedTypes", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];

  const imageAdorner = new QuestionImageAdornerViewModel(
    creator,
    question,
    <any>{},
    null
  );
  expect(imageAdorner.acceptedTypes).toBe(imageMimeTypes);
  question.contentMode = "video";
  expect(imageAdorner.acceptedTypes).toBe("video/*");
  question.contentMode = "image";
  expect(imageAdorner.acceptedTypes).toBe(imageMimeTypes);
});

test("QuestionImageAdornerViewModel pass question into onUploadFile event", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const rootElement = document.createElement("div");
  rootElement.innerHTML = "<input type='file' class='svc-choose-file-input' />";
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(
    creator,
    question,
    <any>{}
  );
  imageAdorner.rootElement = rootElement;

  let counter = 0;
  creator.onUploadFile.add((s, o) => {
    expect(o.question).toEqual(question);
    counter++;
  });
  creator.onOpenFileChooser.add((s, o) => {
    o.callback([{}]);
  });
  imageAdorner.chooseFile(imageAdorner);
  expect(counter).toEqual(1);
});

test("QuestionRatingAdornerViewModel respect maxRateValues with no rate values", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", name: "q1", rateMax: 3 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );

  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.element.rateValues.length).toBe(0);

  ratingAdorner.addItem(ratingAdorner);
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.element.rateMax).toBe(4);
  expect(ratingAdorner.element.rateValues.length).toBe(0);

  ratingAdorner.removeItem(ratingAdorner);
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.element.rateMax).toBe(3);
  expect(ratingAdorner.element.rateValues.length).toBe(0);
});

test("QuestionRatingAdornerViewModel disabled add remove", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", rateType: "smileys", name: "q1", rateMin: 1, rateMax: 10 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );

  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeFalsy();

  ratingAdorner.addItem(ratingAdorner);
  expect(ratingAdorner.element.rateMax).toBe(10);

  for (let i = 1; i <= 7; i++) ratingAdorner.removeItem(ratingAdorner);
  expect(ratingAdorner.element.rateMax).toBe(3);
  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();

  ratingAdorner.removeItem(ratingAdorner);
  expect(ratingAdorner.element.rateMax).toBe(2);
  expect(ratingAdorner.enableRemove).toBeFalsy();
  expect(ratingAdorner.enableAdd).toBeTruthy();

  ratingAdorner.removeItem(ratingAdorner);
  expect(ratingAdorner.element.rateMax).toBe(2);
  expect(ratingAdorner.enableRemove).toBeFalsy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
});

test("QuestionRatingAdornerViewModel respect library limits", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", name: "q1", rateMax: 3 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );
  creator.maxRateValues = 0;
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  question.rateMax = 20;
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeFalsy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  question.rateMax = 2;
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeFalsy();

  question.rateMax = 15;
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeTruthy();

  question.rateType = "smileys";
  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.allowRemove).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeFalsy();
  expect(ratingAdorner.enableRemove).toBeTruthy();

  creator.readOnly = true;
  expect(ratingAdorner.allowAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeFalsy();
  expect(ratingAdorner.enableAdd).toBeFalsy();
  expect(ratingAdorner.enableRemove).toBeFalsy();

});

test("QuestionRatingAdornerViewModel button styles", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", name: "q1", rateMax: 3 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );
  const addAction = ratingAdorner.rateActionsContainer.getActionById("add");
  const removeAction = ratingAdorner.rateActionsContainer.getActionById("remove");
  expect(addAction.enabled).toBeTruthy();
  expect(removeAction.enabled).toBeTruthy();
  question.rateMax = 2;
  expect(addAction.enabled).toBeTruthy();
  expect(removeAction.enabled).toBeFalsy();
  question.rateMax = 4;
  expect(addAction.enabled).toBeFalsy();
  expect(removeAction.enabled).toBeTruthy();
});

test("QuestionRatingAdornerViewModel controlsClassNames", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", name: "q1", rateMax: 3 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );
  expect(ratingAdorner.hasTopLabel).toBe(false);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls");
  question.minRateDescription = "min";
  question.rateDescriptionLocation = "leftRight";
  expect(ratingAdorner.hasTopLabel).toBe(false);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls");

  question.minRateDescription = "min";
  question.rateDescriptionLocation = "top";
  expect(ratingAdorner.hasTopLabel).toBe(true);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls svc-rating-question-controls--labels-top");

  question.minRateDescription = "min";
  question.rateDescriptionLocation = "topBottom";
  expect(ratingAdorner.hasTopLabel).toBe(true);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls svc-rating-question-controls--labels-top");

  question.minRateDescription = "";
  question.rateDescriptionLocation = "top";
  expect(ratingAdorner.hasTopLabel).toBe(false);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls");

  question.minRateDescription = "";
  question.rateDescriptionLocation = "topBottom";
  expect(ratingAdorner.hasTopLabel).toBe(false);
  expect(ratingAdorner.controlsClassNames).toBe("svc-rating-question-controls svc-item-value-controls");
});
test("QuestionRatingAdornerViewModel respect maxRateValues with rate values", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{
      type: "rating", name: "q1", "rateValues": [
        "item1",
        "item2",
        "item3"
      ]
    }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );

  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.element.rateValues.length).toBe(3);

  ratingAdorner.addItem(ratingAdorner);
  expect(ratingAdorner.enableAdd).toBeFalsy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.element.rateMax).toBe(5);
  expect(ratingAdorner.element.rateValues.length).toBe(4);

  ratingAdorner.removeItem(ratingAdorner);
  expect(ratingAdorner.enableAdd).toBeTruthy();
  expect(ratingAdorner.enableRemove).toBeTruthy();
  expect(ratingAdorner.element.rateMax).toBe(5);
  expect(ratingAdorner.element.rateValues.length).toBe(3);
});

test("ImageItemValueWrapperViewModel raises onItemValueAdded", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1" }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const imegItem = new ImageItemValue("item1");
  const imageItemAdorner = new ImageItemValueWrapperViewModel(
    creator,
    question,
    imegItem,
    undefined,
    undefined as any
  );

  let callCount = 0;
  creator.onItemValueAdded.add(() => {
    callCount++;
  });
  creator.onUploadFile.add((s, o) => {
    o.callback("success", {});
  });

  imageItemAdorner["isChoosingNewFile"] = true;
  imageItemAdorner.uploadFiles([{}]);

  expect(callCount).toBe(1);
  expect(imageItemAdorner["isChoosingNewFile"]).toBeFalsy();

  imageItemAdorner.uploadFiles([{}]);

  expect(callCount).toBe(1);
  expect(imageItemAdorner["isChoosingNewFile"]).toBeFalsy();
});

test("Image Picker new choices should not set text to empty string", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", showLabel: true }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const newItemAdorner = new ImageItemValueWrapperViewModel(
    creator,
    question,
    question.newItem,
    undefined,
    {} as HTMLElement
  );

  creator.onUploadFile.add((s, o) => {
    o.callback("success", "data:image/png;base64,test");
  });

  newItemAdorner["isChoosingNewFile"] = true;
  newItemAdorner.uploadFiles([{}]);

  expect(question.choices).toHaveLength(1);
  const choice = question.choices[0];
  expect(choice.hasText).toBeFalsy();
  expect(choice.text).toEqual(choice.value);
  expect(JSON.stringify(choice.toJSON())).not.toContain("\"text\"");
  expect(choice.toJSON()).toEqual({
    value: choice.value,
    imageLink: "data:image/png;base64,test"
  });

  creator.createNewItemValue(question);
  expect(question.choices).toHaveLength(2);
  expect(question.choices[1].hasText).toBeFalsy();
  expect(JSON.stringify(question.choices[1].toJSON())).not.toContain("\"text\"");

  question.choices[1].text = "Custom label";
  expect(question.choices[1].hasText).toBeTruthy();
  expect(question.choices[1].toJSON().text).toEqual("Custom label");
  expect(question.choices[1].text).toEqual("Custom label");
});

test("ImageItemValueWrapperViewModel acceptedTypes", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1" }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const imegItem = new ImageItemValue("item1");
  const imageItemAdorner = new ImageItemValueWrapperViewModel(
    creator,
    question,
    imegItem,
    undefined,
    undefined as any
  );
  expect(imageItemAdorner.acceptedTypes).toBe(imageMimeTypes);
  question.contentMode = "video";
  expect(imageItemAdorner.acceptedTypes).toBe("video/*");
  question.contentMode = "image";
  expect(imageItemAdorner.acceptedTypes).toBe(imageMimeTypes);
});

test("remove() and ", () => {
  const creator = new CreatorTester();
  let allowRemove = false;
  creator.onCollectionItemDeletingCallback = (
    obj: Base,
    property: JsonObjectProperty,
    collection: Array<Base>,
    item: Base
  ): boolean => {
    return allowRemove;
  };
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[1]);
  expect(question.choices).toHaveLength(3);
  newItemAdorner.remove(newItemAdorner);
  expect(question.choices).toHaveLength(3);
  allowRemove = true;
  newItemAdorner.remove(newItemAdorner);
  expect(question.choices).toHaveLength(2);
});
test("item value remove() and add() do nothing without the permission", () => {
  const creator = new CreatorTester();
  creator.onElementAllowOperations.add((sender, options) => {
    options.allowEdit = false;
  });
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const itemAdorner = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  const noneAdorner = new ItemValueWrapperViewModel(creator, question, question.noneItem);
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.newItem);

  itemAdorner.remove(itemAdorner);
  expect(question.choices.map((item) => item.value)).toEqual([1, 2, 3]);
  newItemAdorner.add(newItemAdorner);
  expect(question.choices.map((item) => item.value)).toEqual([1, 2, 3]);
  noneAdorner.add(noneAdorner);
  expect(question.showNoneItem).toBeFalsy();
});

test("Do not select choices if a question in a matrix mode (popup in our case) ", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "checkbox", name: "q1", choices: [1, 2, 3] },
      { type: "checkbox", name: "q2", choices: [1, 2, 3] }
    ]
  };
  const q1 = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const q2 = <QuestionCheckboxModel>creator.survey.getAllQuestions()[1];
  q2.inMatrixMode = true;
  const q1ItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[1]);
  const q2ItemAdorner = new ItemValueWrapperViewModel(creator, q2, q2.choices[1]);
  q1ItemAdorner.select(q1ItemAdorner, undefined);
  expect(creator.selectedElementName).toBe("q1");
  q2ItemAdorner.select(q2ItemAdorner, undefined);
  expect(creator.selectedElementName).toBe("q1");
  q2.inMatrixMode = false;
  q2ItemAdorner.select(q2ItemAdorner, undefined);
  expect(creator.selectedElementName).toBe("q2");
});

test("Refuse and Don't know items", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "checkbox", name: "q1", choices: [1, 2, 3] }
    ]
  };
  const q1 = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const refuseItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.refuseItem);
  const dontKnowItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.dontKnowItem);

  refuseItemAdorner.add(refuseItemAdorner);
  expect(q1.showRefuseItem).toBeTruthy();
  refuseItemAdorner.remove(refuseItemAdorner);
  expect(q1.showRefuseItem).toBeFalsy();

  dontKnowItemAdorner.add(dontKnowItemAdorner);
  expect(q1.showDontKnowItem).toBeTruthy();
  dontKnowItemAdorner.remove(dontKnowItemAdorner);
  expect(q1.showDontKnowItem).toBeFalsy();
});

test("ImageItemValueWrapperViewModel remove action follows allowRemove", () => {
  const creator = new CreatorTester();
  creator.minChoices = 2;
  creator.onCollectionItemAllowOperations.add((sender, options) => {
    if (options.item.value === "b") options.allowDelete = false;
  });
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [
      { value: "a", imageLink: "a.png" }, { value: "b", imageLink: "b.png" }, { value: "c", imageLink: "c.png" }
    ] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const adorners = question.choices.map((item) => new ImageItemValueWrapperViewModel(creator, question, item, undefined, {} as HTMLElement));
  const removeVisible = () => adorners.map((adorner) => adorner.topActionsContainer.getActionById("remove").visible);
  expect(removeVisible(), "allowDelete: false hides it").toEqual([true, false, true]);

  question.choices.splice(2, 1);
  expect(removeVisible().slice(0, 2), "minChoices reached").toEqual([false, false]);

  adorners.forEach((adorner) => adorner.dispose());
});

test("ImageItemValueWrapperViewModel isUploading", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const imageItemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.choices[0], undefined, {} as HTMLElement);
  let uploadCount = 0;
  creator.onUploadFile.add((s, o) => {
    expect(imageItemAdorner.isUploading).toBeTruthy();
    uploadCount++;
    o.callback({}, "success");
  });
  expect(imageItemAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(0);
  imageItemAdorner.uploadFiles([{}]);
  expect(imageItemAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(1);
});

test("QuestionImageAdornerViewModel isUploading", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any);
  imageAdorner.rootElement = { getElementsByClassName: () => [{}] } as any;
  let uploadCount = 0;
  creator.onOpenFileChooser.add((s, o) => {
    o.callback([{}]);
  });
  creator.onUploadFile.add((s, o) => {
    expect(imageAdorner.isUploading).toBeTruthy();
    uploadCount++;
    o.callback({}, "success");
  });
  expect(imageAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(0);
  imageAdorner.chooseFile(imageAdorner);
  expect(imageAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(1);
});

test("QuestionImageAdornerViewModel filePresentationModel triggers creator.onUploadFile", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);

  let uploadCount = 0;
  creator.onUploadFile.add((s, o) => {
    uploadCount++;
    o.callback({}, "success");
  });
  expect(uploadCount).toBe(0);

  imageAdorner.filePresentationModel.loadFiles([<any>{}]);

  expect(uploadCount).toBe(1);
});

test("QuestionImageAdornerViewModel triggers creator.onClearFile event", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  question.value = [{}];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);

  let clearCount = 0;
  creator.onClearFile.add((s, o) => {
    clearCount++;
    o.callback({}, "success");
  });
  expect(clearCount).toBe(0);

  imageAdorner.filePresentationModel.clear();
  expect(clearCount).toBe(1);
});

test("QuestionImageAdornerViewModel filePresentationModel creates own survey instance", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);
  const imageAdorner2 = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);

  expect(imageAdorner.filePresentationModel.getSurvey() === question.getSurvey()).toBeFalsy();
  expect(imageAdorner2.filePresentationModel.getSurvey() === question.getSurvey()).toBeFalsy();
  expect(imageAdorner.filePresentationModel.getSurvey() === imageAdorner2.filePresentationModel.getSurvey()).toBeFalsy();
  expect((question.getSurvey() as SurveyModel).onUploadFiles.isEmpty).toBeTruthy();
});

test("LogoImageViewModel isUploading", () => {
  const creator = new CreatorTester();
  const logoImageAdorner = new LogoImageViewModel(creator, { getElementsByClassName: () => [{ files: [{}] }] } as any);
  let uploadCount = 0;
  creator.onOpenFileChooser.add((s, o) => {
    o.callback([{}]);
  });
  creator.onUploadFile.add((s, o) => {
    expect(logoImageAdorner.isUploading).toBeTruthy();
    uploadCount++;
    o.callback({}, "success");
  });
  expect(logoImageAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(0);
  logoImageAdorner.chooseFile(logoImageAdorner);
  expect(logoImageAdorner.isUploading).toBeFalsy();
  expect(uploadCount).toBe(1);
});

test("LogoImageViewModel isUploading", () => {
  const creator = new CreatorTester();
  const logoImageAdorner = new LogoImageViewModel(creator, { getElementsByClassName: () => [{ files: [{}] }] } as any);
  expect(logoImageAdorner.acceptedTypes).toBe(imageMimeTypes);
});

test("LogoImageViewModel chooseLogoAriaLabel", () => {
  const creator = new CreatorTester();
  const logoImageAdorner = new LogoImageViewModel(creator, null);
  expect(logoImageAdorner.chooseLogoAriaLabel).toBe("Upload logo");
});

test("QuestionRatingAdornerViewModel allowAdd allowRemove on property readonly", () => {
  const creator = new CreatorTester();
  creator.maxRateValues = 4;
  creator.JSON = {
    elements: [{ type: "rating", name: "q1", rateMax: 3 }]
  };
  const question = <QuestionRatingModel>creator.survey.getAllQuestions()[0];

  const ratingAdorner = new QuestionRatingAdornerViewModel(
    creator,
    question,
    <any>{}
  );

  var eventFunction = (sender, options) => {
    if (options.property.name === "rateValues") {
      options.readOnly = true;
    }
  };

  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();

  creator.onPropertyGetReadOnly.add((sender, options) => eventFunction(sender, options));

  expect(ratingAdorner.allowAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeFalsy();

  eventFunction = (sender, options) => {
    if (options.property.name === "rateCount") {
      options.readOnly = true;
    }
  };

  expect(ratingAdorner.allowAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeFalsy();

  eventFunction = (sender, options) => {
    if (options.property.name === "rateMax") {
      options.readOnly = true;
    }
  };

  expect(ratingAdorner.allowAdd).toBeFalsy();
  expect(ratingAdorner.allowRemove).toBeFalsy();

  question.autoGenerate = false;

  expect(ratingAdorner.allowAdd).toBeTruthy();
  expect(ratingAdorner.enableAdd).toBeTruthy();
});

test("calculateDragOverLocation", () => {
  let location = calculateDragOverLocation(150, 120, { x: 100, y: 100, width: 300, height: 100 });
  expect(location).toBe(DropIndicatorPosition.Left);
  // creatorSettings.dragDrop.allowDragToTheSameLine = false;
  location = calculateDragOverLocation(150, 120, { x: 100, y: 100, width: 300, height: 100 }, "top-bottom");
  expect(location).toBe(DropIndicatorPosition.Top);
  location = calculateDragOverLocation(350, 170, { x: 100, y: 100, width: 300, height: 100 }, "top-bottom");
  expect(location).toBe(DropIndicatorPosition.Bottom);
  // creatorSettings.dragDrop.allowDragToTheSameLine = true;
  location = calculateDragOverLocation(350, 170, { x: 100, y: 100, width: 300, height: 100 });
  expect(location).toBe(DropIndicatorPosition.Right);
});

test("ImageItemValueWrapperViewModel pass context to onOpenFileChooser event", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const rootElement = document.createElement("div");
  rootElement.innerHTML = "<input type='file' class='svc-choose-file-input' />";
  const imageItemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.choices[0], undefined, rootElement);

  let context: any = undefined;
  creator.onOpenFileChooser.add((s, o) => {
    context = {
      element: o.element,
      item: o.item
    };
    o.callback([{}]);
  });
  creator.onUploadFile.add((s, o) => {
    o.callback({}, "success");
  });
  imageItemAdorner.chooseFile(imageItemAdorner);
  expect(context).toBeDefined();
  expect(context.element).toBe(question);
  expect(context.item).toBe(question.choices[0]);
});

test("ImageItemValueWrapperViewModel shouldn't override existing image if upload fails", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "imagepicker", name: "q1", choices: [1, 2, 3] }]
  };
  const question = <QuestionImagePickerModel>creator.survey.getAllQuestions()[0];
  const rootElement = document.createElement("div");
  rootElement.innerHTML = "<input type='file' class='svc-choose-file-input' />";
  const imageItemAdorner = new ImageItemValueWrapperViewModel(creator, question, question.choices[0], undefined, rootElement);

  const successFile = "image1.png";
  const errorFile = "image2.png";
  let isSuccess = true;
  creator.onOpenFileChooser.add((s, o) => {
    o.callback([{}]);
  });
  creator.onUploadFile.add((s, o) => {
    o.callback(isSuccess ? "success" : "error", isSuccess ? successFile : errorFile);
  });
  imageItemAdorner.chooseFile(imageItemAdorner);
  expect(question.choices[0].imageLink).toBe(successFile);
  isSuccess = false;
  imageItemAdorner.chooseFile(imageItemAdorner);
  expect(question.choices[0].imageLink).toBe(successFile);
});

test("QuestionImageAdornerViewModel onOpenFileChooser event is raised", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "image", name: "q1" }]
  };
  let log = "";
  let lastContext: any;
  creator.onOpenFileChooser.add((s, o) => {
    log += "->onOpenFileChooser";
    lastContext = o.context;
    o.callback([]);
  });
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);
  const filePresentationModel = imageAdorner.filePresentationModel;
  const fileQuestionAdornerSurvey = imageAdorner.filePresentationModel.getSurvey();

  expect(log).toBe("");
  fileQuestionAdornerSurvey.chooseFiles(document.createElement("input"), () => { }, { element: question, elementType: question.getType(), propertyName: "imageLink" });
  expect(log).toBe("->onOpenFileChooser");
  expect(lastContext.element).toEqual(question);
  expect(lastContext.elementType).toEqual("image");
  expect(lastContext.propertyName).toEqual("imageLink");
});

test("QuestionImageAdornerViewModel updated on locale changed", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    "locale": "default",
    "title": {
      "default": "Default Locale",
      "fr": "French"
    },
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "image",
            "name": "question1",
            "imageLink": {
              "fr": "im2fr"
            },
          }
        ]
      }
    ]
  };
  const question = <QuestionImageModel>creator.survey.getAllQuestions()[0];
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);

  expect(imageAdorner.isEmptyElement).toBeTruthy();

  creator.survey.locale = "fr";
  expect(imageAdorner.isEmptyElement).toBeFalsy();
});

test("QuestionImageAdornerViewModel imageLinkValueChangedHandler", () => {
  const creator = new CreatorTester();
  const question = new QuestionImageModel("q1");
  question.imageLink = "test";
  const imageAdorner = new QuestionImageAdornerViewModel(creator, question, undefined as any, { getElementsByClassName: () => [{}] } as any);
  expect(imageAdorner.isEmptyElement).toBeFalsy();
  imageAdorner.detachFromUI();
  expect(imageAdorner.question).toBeUndefined();
  imageAdorner.imageLinkValueChangedHandler();
  expect(imageAdorner.isEmptyElement).toBeTruthy();
});
test("Show/hide choiceitem panel", (): any => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 2;
  creator.JSON = {
    elements: [{ type: "checkbox", name: "q1", choices: [1, 2, 3] },
      { type: "dropdown", name: "q2", choices: [1, 2, 3] }]
  };
  const q1 = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const q2 = <QuestionDropdownModel>creator.survey.getQuestionByName("q2");

  const selectAllItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.selectAllItem);
  const firstItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[1]);
  expect(firstItemAdorner.canShowPanel()).toBeTruthy();
  expect(selectAllItemAdorner.canShowPanel()).toBeFalsy();
  const secondItemAdorner = new ItemValueWrapperViewModel(creator, q2, q2.choices[1]);
  expect(secondItemAdorner.canShowPanel()).toBeFalsy();
  expect(firstItemAdorner.showPanel).toBeFalsy();
  expect(firstItemAdorner.item.panel.wasRendered).toBeFalsy();
  firstItemAdorner.togglePanel();
  expect(firstItemAdorner.showPanel).toBeTruthy();
  expect(firstItemAdorner.item.panel.wasRendered).toBeTruthy();
});
test("Show/hide choiceitem panel based on creator.maxChoiceContentNestingLevel", (): any => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 2;
  creator.JSON = {
    elements: [{
      type: "checkbox", name: "q1",
      choices: [{ value: 1, elements: [{ type: "checkbox", name: "q2", choices: [1, 2, 3] }] }, 2, 3]
    }]
  };
  const q1 = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const q2 = <QuestionDropdownModel>creator.survey.getQuestionByName("q2");
  let firstItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[0]);
  let secondItemAdorner = new ItemValueWrapperViewModel(creator, q2, q2.choices[1]);
  creator.maxChoiceContentNestingLevel = 0;
  expect(firstItemAdorner.canShowPanel()).toBeFalsy();
  expect(secondItemAdorner.canShowPanel()).toBeFalsy();
  creator.maxChoiceContentNestingLevel = 1;
  firstItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[0]);
  secondItemAdorner = new ItemValueWrapperViewModel(creator, q2, q2.choices[1]);
  expect(firstItemAdorner.canShowPanel()).toBeTruthy();
  expect(secondItemAdorner.canShowPanel()).toBeFalsy();
  creator.maxChoiceContentNestingLevel = 2;
  firstItemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[0]);
  secondItemAdorner = new ItemValueWrapperViewModel(creator, q2, q2.choices[1]);
  expect(firstItemAdorner.canShowPanel()).toBeTruthy();
  expect(secondItemAdorner.canShowPanel()).toBeTruthy();
});
test("Do not collapse choice panel on adding a new question into empty panel", (): any => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 1;
  creator.JSON = {
    elements: [{
      type: "checkbox", name: "q1",
      choices: [1, 2, 3]
    }]
  };
  const q1 = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const itemAdorner = new ItemValueWrapperViewModel(creator, q1, q1.choices[0]);
  itemAdorner.showPanel = true;
  const panelAdorner = new QuestionAdornerViewModel(creator, itemAdorner.item.panel, undefined as any);
  panelAdorner.addNewQuestion();
  expect(q1.choices[0].elements).toHaveLength(1);
  expect(itemAdorner.showPanel).toBeTruthy();
  const itemAdorner2 = new ItemValueWrapperViewModel(creator, q1, q1.choices[0]);
  expect(itemAdorner2.showPanel).toBeTruthy();
});
test("ExpandCollapseManager for choice item panel", (): any => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 1;
  creator.JSON = {
    elements: [{
      type: "checkbox", name: "q1",
      choices: [1, 2, 3]
    }]
  };
  const manager = creator.expandCollapseManager;
  const question = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const adorner1_1 = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  const adorner2_1 = new ItemValueWrapperViewModel(creator, question, question.choices[1]);
  const adorner3_1 = new ItemValueWrapperViewModel(creator, question, question.choices[2]);
  expect(manager.isChoiceExpanded(question.choices[0])).toBeFalsy();
  adorner1_1.showPanel = true;
  expect(adorner1_1.showPanel).toBeTruthy();
  expect(manager.isChoiceExpanded(question.choices[0])).toBeTruthy();
  const adorner1_2 = new ItemValueWrapperViewModel(creator, question, question.choices[0]);
  expect(manager.isChoiceExpanded(question.choices[0])).toBeTruthy();
  expect(adorner1_2.showPanel).toBeTruthy();
  adorner2_1.showPanel = true;
  expect(adorner2_1.showPanel).toBeTruthy();
  expect(adorner3_1.showPanel).toBeFalsy();
  expect(manager.isChoiceExpanded(question.choices[1])).toBeTruthy();

  manager.collapseChoices(question.choices);
  expect(adorner1_1.showPanel).toBeFalsy();
  expect(adorner1_2.showPanel).toBeFalsy();
  expect(adorner2_1.showPanel).toBeFalsy();
  expect(adorner3_1.showPanel).toBeFalsy();
  expect(manager.isChoiceExpanded(question.choices[0])).toBeTruthy();
  expect(manager.isChoiceExpanded(question.choices[1])).toBeTruthy();

  manager.expandChoices();
  expect(adorner1_1.showPanel).toBeTruthy();
  expect(adorner1_2.showPanel).toBeTruthy();
  expect(adorner2_1.showPanel).toBeTruthy();
  expect(adorner3_1.showPanel).toBeFalsy();
  expect(manager.isChoiceExpanded(question.choices[0])).toBeTruthy();
  expect(manager.isChoiceExpanded(question.choices[1])).toBeTruthy();
  expect(manager.isChoiceExpanded(question.choices[2])).toBeFalsy();

  adorner2_1.dispose();
  expect(manager.isChoiceExpanded(question.choices[1])).toBeFalsy();
  adorner1_1.dispose();
  expect(manager.isChoiceExpanded(question.choices[0])).toBeTruthy();
  adorner1_2.dispose();
  expect(manager.isChoiceExpanded(question.choices[0])).toBeFalsy();
});
test("Adorner should react on calling function of choiceItem", (): any => {
  const creator = new CreatorTester();
  creator.maxChoiceContentNestingLevel = 1;
  creator.JSON = {
    elements: [{
      type: "checkbox", name: "q1",
      choices: [1, 2, 3]
    }]
  };
  const question = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const choiceItem = <ChoiceItem>question.choices[0];
  const adorner = new ItemValueWrapperViewModel(creator, question, choiceItem);
  expect(adorner.showPanel).toBeFalsy();
  choiceItem.onExpandPanelAtDesign.fire(choiceItem, {});
  expect(adorner.showPanel).toBeTruthy();
  expect(choiceItem.onExpandPanelAtDesign.length).toBe(1);
  adorner.dispose();
  expect(choiceItem.onExpandPanelAtDesign.length).toBe(0);
});
test("item value: a click on a choice that is not added yet does not add it", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }] };
  const question = <QuestionCheckboxModel>creator.survey.getAllQuestions()[0];
  const newItemAdorner = new ItemValueWrapperViewModel(creator, question, question.newItem);
  const noneAdorner = new ItemValueWrapperViewModel(creator, question, question.visibleChoices.filter(c => c === question.noneItem)[0]);
  expect(newItemAdorner.allowAdd).toBeTruthy();
  expect(noneAdorner.allowAdd).toBeTruthy();

  const click = <any>{ target: {}, stopPropagation: () => { } };
  newItemAdorner.select(newItemAdorner, click);
  expect(question.choices.length).toBe(2);
  noneAdorner.select(noneAdorner, click);
  expect(question.showNoneItem).toBeFalsy();

  newItemAdorner.dispose();
  noneAdorner.dispose();
});
