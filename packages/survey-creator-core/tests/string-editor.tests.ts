import { describe, expect, test, vi } from "vitest";
import { StringEditorConnector, StringItemsNavigatorBase, StringEditorViewModelBase } from "../src/components/string-editor";
import { SurveyModel, LocalizableString, Serializer, QuestionMatrixDropdownModel, QuestionSelectBase, ItemValue, QuestionDropdownModel, QuestionRadiogroupModel, QuestionPanelDynamicModel, sanitizeEditableContent, settings, QuestionRatingModel, QuestionMultipleTextModel, QuestionMatrixModel, QuestionCheckboxModel, QuestionTextModel, QuestionMatrixDynamicModel, QuestionImagePickerModel } from "survey-core";
import { CreatorTester } from "./creator-tester";
import { ItemValueWrapperViewModel } from "../src/components/item-value";
import { QuestionRatingAdornerViewModel } from "../src/components/question-rating";
import { QuestionAdornerViewModel } from "../src/components/question";

vi.mock("survey-core", async () => ({
  ...await vi.importActual("survey-core"),
  sanitizeEditableContent: vi.fn(),
}));
test("Clicking the string editor frame selects all text", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [{ elements: [{ type: "text", name: "q1", title: "Question 1" }] }]
  };
  const editor = new StringEditorViewModelBase(creator.survey.getQuestionByName("q1").locTitle, creator);
  const wrapper = document.createElement("span");
  const element = document.createElement("span");
  element.contentEditable = "true";
  element.tabIndex = 0;
  element.textContent = "Question 1";
  wrapper.appendChild(element);
  document.body.appendChild(wrapper);
  try {
    element.focus();
    editor.onFocus({ target: element });
    expect(window.getSelection()?.toString()).toEqual("");
    editor.onClick({ stopPropagation: () => { } });
    expect(window.getSelection()?.toString()).toEqual("Question 1");
    editor.onClick({ stopPropagation: () => { } });
    window.getSelection()?.collapse(element.firstChild, 0);
    editor.onMouseUp({ target: element } as any);
    expect(window.getSelection()?.toString()).toEqual("");
  } finally {
    document.body.removeChild(wrapper);
    editor.dispose();
  }
});
test("Test css", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        elements: [
          { name: "q", type: "text" }
        ]
      }
    ]
  };
  const survey = creator.survey;
  const stringEditorSurveyTitle = new StringEditorViewModelBase(survey.locTitle, creator);
  expect(stringEditorSurveyTitle.className("")).toEqual("svc-string-editor");

  const stringEditorQuestion = new StringEditorViewModelBase(survey.getQuestionByName("q").locDescription, creator);

  expect(stringEditorQuestion.className("")).toEqual("svc-string-editor svc-string-editor--hidden svc-string-editor--multiline");
  expect(stringEditorQuestion.className("desc")).toEqual("svc-string-editor svc-string-editor--multiline");
});
test("Test string editor content editable", (): any => {
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({
    pages: [
      {
        elements: [
          { name: "q1", type: "text" },
          { name: "q2", type: "comment" },
          { name: "q3", type: "text" }
        ]
      }
    ]
  });

  Serializer.getProperty(
    "comment",
    "description"
  ).readOnly = true;

  creator.onPropertyGetReadOnly.add(function (editor, options) {
    var obj = options.element;
    if (!obj || !obj.page) return;

    //you may check obj.getType();
    if (obj.name === "q3") {
      options.readOnly = true;
    }
  });

  var stringEditorQuestion1Description = new StringEditorViewModelBase(new LocalizableString(survey.getQuestionByName("q1"), false, "description"), creator);
  expect(stringEditorQuestion1Description.contentEditable).toEqual(true);
  expect(stringEditorQuestion1Description.className("desc")).toEqual("svc-string-editor svc-string-editor--multiline");
  var stringEditorQuestion2Description = new StringEditorViewModelBase(new LocalizableString(survey.getQuestionByName("q2"), false, "description"), creator);
  expect(stringEditorQuestion2Description.contentEditable).toEqual(false);
  expect(stringEditorQuestion2Description.className("desc")).toEqual("svc-string-editor svc-string-editor--readonly svc-string-editor--multiline");
  var stringEditorQuestion3Description = new StringEditorViewModelBase(new LocalizableString(survey.getQuestionByName("q3"), false, "description"), creator);
  expect(stringEditorQuestion3Description.contentEditable).toEqual(false);
});

test("Reset the placeholder cache when the loc string changes via setLocString", (): any => {
  const creator = new CreatorTester();
  const survey = new SurveyModel({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }] });
  const descProp: any = Serializer.findProperty("question", "description");
  const prevPlaceholder = descProp.placeholder;
  descProp.placeholder = undefined;
  try {
    const locDesc1 = new LocalizableString(survey.getQuestionByName("q1"), false, "description");
    const se = new StringEditorViewModelBase(locDesc1, creator);
    // No placeholder configured and no text -> the description editor is hidden.
    expect(se.placeholder).toEqual("");
    expect(se.className("").indexOf("svc-string-editor--hidden") !== -1).toBe(true);

    // A placeholder becomes available, and the same editor model is reused for another empty
    // description (as a React component is now that element ids are deterministic across reloads).
    descProp.placeholder = "Q placeholder";
    se.setLocString(new LocalizableString(survey.getQuestionByName("q2"), false, "description"));

    expect(se.placeholder).not.toEqual("");
    expect(se.className("").indexOf("svc-string-editor--hidden") !== -1).toBe(false);
  } finally {
    descProp.placeholder = prevPlaceholder;
  }
});
test("Test string editor select questions items readonly", (): any => {

  function checkItemEdit() {
    const q0 = <QuestionDropdownModel>survey.getQuestionByName("q0");
    const q1 = <QuestionDropdownModel>survey.getQuestionByName("q1");
    const q2 = <QuestionDropdownModel>survey.getQuestionByName("q2");
    var seQ0ch0 = new StringEditorViewModelBase(q0.choices[0].locText, creator);
    var seQ0ch1 = new StringEditorViewModelBase(q0.choices[1].locText, creator);
    var seQ1ch0 = new StringEditorViewModelBase(q1.choices[0].locText, creator);
    var seQ1ch1 = new StringEditorViewModelBase(q1.choices[1].locText, creator);
    var seQ2ch0 = new StringEditorViewModelBase(q2.choices[0].locText, creator);
    var seQ2ch1 = new StringEditorViewModelBase(q2.choices[1].locText, creator);
    return [
      seQ0ch0.contentEditable,
      seQ0ch1.contentEditable,
      seQ1ch0.contentEditable,
      seQ1ch1.contentEditable,
      seQ2ch0.contentEditable,
      seQ2ch1.contentEditable
    ];
  }
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({
    pages: [
      {
        elements: [
          {
            type: "dropdown",
            name: "q0",
            choices: ["Item 1", "Item 2"],
          },
          {
            type: "dropdown",
            name: "q1",
            choices: ["Item 1", "Item 2"],
          },
          {
            type: "imagepicker",
            name: "q2",
            choices: ["Item 1", "Item 2"],
          }
        ]
      }
    ]
  });

  expect(checkItemEdit()).toEqual([true, true, true, true, true, true]);

  Serializer.getProperty("itemvalue", "text").readOnly = true;
  expect(checkItemEdit()).toEqual([false, false, false, false, false, false]);
  Serializer.getProperty("itemvalue", "text").readOnly = false;

  Serializer.getProperty("dropdown", "choices").readOnly = true;
  expect(checkItemEdit()).toEqual([false, false, false, false, true, true]);
  Serializer.getProperty("dropdown", "choices").readOnly = false;

  creator.onPropertyGetReadOnly.add(function (editor, options) {
    if (options.element?.isDescendantOf("dropdown") && options.property.name == "choices")
      options.readOnly = true;
  });
  expect(checkItemEdit()).toEqual([false, false, false, false, true, true]);

  creator.onPropertyGetReadOnly.add(function (editor, options) {
    if (options.element?.isDescendantOf("itemvalue") && options.parentElement && options.parentElement.name == "q0" && options.parentElement.choices.indexOf(options.element) == 0)
      options.readOnly = false;
  });
  expect(checkItemEdit()).toEqual([false, false, false, false, true, true]);
  creator.onPropertyGetReadOnly.clear();

  creator.onPropertyGetReadOnly.add(function (editor, options) {
    if (options.element?.isDescendantOf("itemvalue") && options.parentElement && options.parentElement.name == "q0" && options.parentElement.choices.indexOf(options.element) == 0)
      options.readOnly = true;
  });
  expect(checkItemEdit()).toEqual([false, true, true, true, true, true]);
  creator.onPropertyGetReadOnly.clear();

  creator.onElementAllowOperations.add(function (editor, options) {
    if (options.element.name === "q1")
      options.allowEdit = false;
  });
  expect(checkItemEdit()).toEqual([true, true, false, false, true, true]);

  creator.onCollectionItemAllowOperations.add(function (editor, options) {
    if (options.element.name == "q0" && options.collection.indexOf(options.item) == 0)
      options.allowEdit = false;
    if (options.element.name == "q1" && options.collection.indexOf(options.item) == 1)
      options.allowEdit = true;
  });
  expect(checkItemEdit()).toEqual([false, true, false, false, true, true]);
});

test("Test string editor content editable for matrix and panels", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "singleQ",
            "choices": [
              "item1",
              "item2"
            ]
          },
          {
            "type": "matrixdynamic",
            "name": "mxDynQ",
            "columns": [
              {
                "name": "Column 1"
              },
              {
                "name": "Column 2"
              }
            ],

            "choices": [
              1,
              2
            ],
            "cellType": "radiogroup"
          },
          {
            "type": "matrixdropdown",
            "name": "mxDDQ",
            "columns": [
              {
                "name": "Column 1"
              },
              {
                "name": "Column 2"
              }
            ],
            "choices": [
              1,
              2
            ],
            "cellType": "radiogroup",
            "rows": [
              "Row 1",
              "Row 2"
            ]
          },
          {
            "type": "panel",
            "name": "panel1",
            "elements": [
              {
                "type": "radiogroup",
                "name": "panelQ",
                "choices": [
                  "item1",
                  "item2"
                ]
              }
            ]
          },
          {
            "type": "paneldynamic",
            "name": "panDynQ",
            "templateElements": [
              {
                "type": "radiogroup",
                "name": "panDynQ1",
                "choices": [
                  {
                    "value": "item1",
                    "text": "item1"
                  },
                  {
                    "value": "item2",
                    "text": "item2"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  var itemValue;
  itemValue = <ItemValue>(<QuestionMatrixDropdownModel>creator.survey.getQuestionByName("mxDDQ")).renderedTable.rows[1].cells[1].question.choices[0];
  expect(itemValue.locText.renderAs).toEqual(LocalizableString.defaultRenderer);

  itemValue = <ItemValue>(<QuestionMatrixDropdownModel>creator.survey.getQuestionByName("mxDynQ")).renderedTable.rows[1].cells[1].question.choices[0];
  expect(itemValue.locText.renderAs).toEqual(LocalizableString.defaultRenderer);
  const singleQ = <QuestionRadiogroupModel>creator.survey.getQuestionByName("singleQ");
  itemValue = <ItemValue>(singleQ.choices[0]);
  expect(itemValue.locText.renderAs).toEqual("editableStringRendererName");
  const panelQ = <QuestionRadiogroupModel>creator.survey.getQuestionByName("panelQ");
  itemValue = panelQ.choices[0];
  expect(itemValue.locText.renderAs).toEqual("editableStringRendererName");
  const panDynQ = <QuestionPanelDynamicModel>creator.survey.getQuestionByName("panDynQ");
  const panDynQ1 = <QuestionRadiogroupModel>panDynQ.template.getQuestionByName("panDynQ1");
  itemValue = panDynQ1.choices[0];
  expect(itemValue.locText.renderAs).toEqual("editableStringRendererName");
});

test("Test string editor inplaceEditChoiceValues + creator.trimValues", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "q0",
            "choices": [
              "item1",
              "item2"
            ]
          }
        ]
      }
    ]
  };

  var itemValue;
  const q0 = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q0");
  itemValue = q0.choices[0];
  var seChoice = new StringEditorViewModelBase(itemValue.locText, creator);
  expect(itemValue.text).toEqual("item1");
  seChoice.onBlur({ target: { innerText: "newItem", innerHTML: "newItem", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.locText.text).toEqual("newItem");
  expect(itemValue.value).toEqual("item1");
  expect(itemValue.text).toEqual("newItem");

  var otherItem;
  const q1 = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q0");
  otherItem = q1.otherItem;
  var seChoiceOther = new StringEditorViewModelBase(otherItem.locText, creator);
  expect(otherItem.text).toEqual("Other (describe)");
  seChoiceOther.onBlur({ target: { innerText: "Other changed", innerHTML: "Other changed", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(otherItem.locText.text).toEqual("Other changed");
  expect(q0.otherText).toEqual("Other changed");

  creator.inplaceEditChoiceValues = true;
  seChoice.onBlur({ target: { innerText: "newItemValue", innerHTML: "newItemValue", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.locText.text).toEqual("newItem");
  expect(itemValue.value).toEqual("newItemValue");
  expect(itemValue.text).toEqual("newItem");

  //creator.trimValues=true, Issue#7180
  creator.trimValues = true;
  seChoice.onBlur({ target: { innerText: "  trimValue  ", innerHTML: "  trimValue  ", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.value).toEqual("trimValue");
});
test("Editing dynamic panel template title/description on the design surface updates templateTitle/templateDescription in Property Grid, #7876", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    pages: [
      {
        elements: [
          {
            type: "paneldynamic",
            name: "panel",
            templateTitle: "Initial title",
            templateDescription: "Initial description"
          }
        ]
      }
    ]
  };
  const question = <QuestionPanelDynamicModel>creator.survey.getQuestionByName("panel");
  creator.selectElement(question);

  const propertyGrid = creator["designerPropertyGrid"].survey;
  const templateTitleQuestion = propertyGrid.getQuestionByName("templateTitle");
  const templateDescriptionQuestion = propertyGrid.getQuestionByName("templateDescription");
  expect(templateTitleQuestion.value).toEqual("Initial title");
  expect(templateDescriptionQuestion.value).toEqual("Initial description");

  // The design surface renders the template panel; its title/description inline editors edit template.locTitle/locDescription
  const template = question.getPanelInDesignMode();
  const titleEditor = new StringEditorViewModelBase(template.locTitle, creator);
  titleEditor.onBlur({ target: { innerText: "Edited title", innerHTML: "Edited title", setAttribute: () => { }, removeAttribute: () => { } } });
  const descriptionEditor = new StringEditorViewModelBase(template.locDescription, creator);
  descriptionEditor.onBlur({ target: { innerText: "Edited description", innerHTML: "Edited description", setAttribute: () => { }, removeAttribute: () => { } } });

  expect(question.templateTitle).toEqual("Edited title");
  expect(question.templateDescription).toEqual("Edited description");
  expect(templateTitleQuestion.value).toEqual("Edited title");
  expect(templateDescriptionQuestion.value).toEqual("Edited description");

  // Clearing the values on the design surface should also update the Property Grid
  titleEditor.onBlur({ target: { innerText: "", innerHTML: "", setAttribute: () => { }, removeAttribute: () => { } } });
  descriptionEditor.onBlur({ target: { innerText: "", innerHTML: "", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(templateTitleQuestion.value).toBeFalsy();
  expect(templateDescriptionQuestion.value).toBeFalsy();
});
test("Keep trailing spaces in the survey title edited on the design surface, Bug#8004", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    title: "Survey",
    pages: [{ name: "page1", elements: [{ type: "text", name: "q1" }] }]
  };
  const survey = creator.survey;
  let modifiedCounter = 0;
  creator.onModified.add(() => { modifiedCounter++; });
  const editor = new StringEditorViewModelBase(survey.locTitle, creator);
  expect(survey.locTitle.allowLineBreaks).toBeFalsy();
  const target = { innerText: "Survey", textContent: "Survey", innerHTML: "Survey", focus: () => { }, parentElement: { click: () => { } }, setAttribute: () => { }, removeAttribute: () => { } };
  editor.onFocus({ target: target });
  target.textContent = "Survey  ";
  target.innerHTML = "Survey  ";
  // A browser drops trailing spaces from innerText once the single-line editor is rendered with "white-space: normal" on blur
  target.innerText = "Survey";
  editor.onBlur({ target: target });
  expect(survey.title).toEqual("Survey  ");
  expect(creator.JSON.title).toEqual("Survey  ");
  expect(modifiedCounter).toBe(1);
});
test("Test string editor inplaceEditChoiceValues + correct non-unique value", (): any => {
  let creator = new CreatorTester();
  creator.JSON = {
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "q0",
            "choices": [
              "item1",
              "item2",
              "newItem"
            ]
          }
        ]
      }
    ]
  };
  creator.inplaceEditChoiceValues = true;
  const q = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q0");
  const itemValue = q.choices[2];
  var seChoice = new StringEditorViewModelBase(itemValue.locText, creator);
  expect(itemValue.text).toEqual("newItem");
  seChoice.onBlur({ target: { innerText: "item1", innerHTML: "item1", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.value).toEqual("item3");
  expect(itemValue.text).toEqual("item3");
});
test("Test string editor onHtmlToMarkdown event", (): any => {
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({
    pages: [
      {
        elements: [
          { name: "q", type: "text" }
        ]
      }
    ]
  });
  const q = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q");
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "description");
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);
  expect(stringEditorSurveyTitle.editAsText).toEqual(true);
  creator.onHtmlToMarkdown.add((survey, options) => {
    options.text = options.html.replace(/\$/g, "*");
  });
  stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);
  expect(stringEditorSurveyTitle.editAsText).toEqual(false);
});
test("Sanitizing in compostion input", (): any => {
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({});
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "title");
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);

  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  expect(sanitizeEditableContent).toHaveBeenCalledTimes(0); // no sanitizer calls according new new approach

  stringEditorSurveyTitle.onCompositionStart({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onInput({ target: null });
  stringEditorSurveyTitle.onCompositionEnd({ target: null });
  expect(sanitizeEditableContent).toHaveBeenCalledTimes(0); // no sanitizer calls according new new approach
});

test("Maxlen check", (): any => {
  Serializer.findProperty("survey", "title").maxLength = 12;
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({});
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "title");
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);

  var target = { innerText: "very long title" };
  stringEditorSurveyTitle.onInput({ target: target });
  expect(target.innerText).toEqual("very long ti");
  Serializer.findProperty("survey", "title").maxLength = -1;
});

test("Maxlen and required", (): any => {
  Serializer.findProperty("survey", "title").maxLength = 12;
  Serializer.findProperty("survey", "title").isRequired = true;
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({ "title": "t" });
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "title");
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe(undefined);
  var target = { innerText: "t", focus: () => { }, parentElement: { click: () => { } } };
  stringEditorSurveyTitle.onFocus({ target: target });
  target.innerText = "title";
  stringEditorSurveyTitle.onInput({ target: target });
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe("5/12");
  stringEditorSurveyTitle.onBlur({ target: target });

  stringEditorSurveyTitle.onFocus({ target: target });
  target.innerText = "";
  stringEditorSurveyTitle.onInput({ target: target });
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe("0/12");

  stringEditorSurveyTitle.onBlur({ target: target });
  stringEditorSurveyTitle.onFocus({ target: target });
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe("0/12");
  Serializer.findProperty("survey", "title").maxLength = -1;
  Serializer.findProperty("survey", "title").required = false;
});

test("Maxlen and EOL", (): any => {
  Serializer.findProperty("survey", "title").maxLength = 12;
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({ "title": "t" });
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "title");
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrSurvey, creator);
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe(undefined);
  var target = { innerText: "t", focus: () => { }, parentElement: { click: () => { } } };

  stringEditorSurveyTitle.onFocus({ target: target });
  target.innerText = "\n";
  stringEditorSurveyTitle.onInput({ target: target });
  expect(stringEditorSurveyTitle.characterCounter.remainingCharacterCounter).toBe("0/12");

  Serializer.findProperty("survey", "title").maxLength = -1;
});

test("StringEditorConnector activate test", (): any => {
  let creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({});
  const locStrSurvey: LocalizableString = new LocalizableString(survey, false, "title");
  var connector = StringEditorConnector.get(locStrSurvey);
  var activated = false;
  connector.onDoActivate.add(() => {
    activated = true;
  });
  connector.activateEditor();
  expect(activated).toBeTruthy();
});

test("StringEditorConnector for selectbase questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2"] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);
  creator.maxChoices = 3;

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorTitle = StringEditorConnector.get(question.locTitle);
  var connectorItem1 = StringEditorConnector.get(question.choices[0].locText);
  var connectorItem2 = StringEditorConnector.get(question.choices[1].locText);
  var activeLocString;
  connectorTitle.onDoActivate.add(sender => activeLocString = sender);
  connectorItem1.onDoActivate.add(sender => activeLocString = sender);
  connectorItem2.onDoActivate.add(sender => activeLocString = sender);
  StringEditorConnector.get(question.newItem.locText).onDoActivate.add(sender => activeLocString = sender);

  connectorTitle.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.choices[0].locText);
  connectorItem1.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.choices[1].locText);
  connectorItem2.onEditComplete.fire(null, {});
  expect(question.choices.map(c => c.value), "Enter on the last choice focuses the new item row and does not create a choice").toEqual(["item1", "item2"]);
  expect(activeLocString).toEqual(question.newItem.locText);
  question.choices.push(question.createItemValue("item3"));
  var connectorItem3 = StringEditorConnector.get(question.choices[2].locText);
  connectorItem3.onDoActivate.add(sender => activeLocString = sender);
  StringItemsNavigatorBase.setQuestion(questionAdorner);
  connectorItem3.onEditComplete.fire(null, {});
  expect(question.choices.map(c => c.value)).toEqual(["item1", "item2", "item3"]);

  connectorItem2.onBackspaceEmptyString.fire(null, {});
  expect(question.choices.map(c => c.value)).toEqual(["item1", "item3"]);
  expect(activeLocString).toEqual(question.choices[0].locText);

  connectorItem1.onBackspaceEmptyString.fire(null, {});
  expect(question.choices.map(c => c.value)).toEqual(["item3"]);
  expect(activeLocString).toEqual(question.choices[0].locText);

  connectorItem3.onBackspaceEmptyString.fire(null, {});
  expect(question.choices.map(c => c.value)).toEqual([]);
});

test("StringEditor backspace and strings with new lines only ", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2"] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const itemValue = question.choices[0];
  var seChoice = new StringEditorViewModelBase(itemValue.locText, creator);
  var connectorItem1 = StringEditorConnector.get(itemValue.locText);
  seChoice.setLocString(itemValue.locText);
  var event = {
    keyCode: 8,
    target: {
      innerText: "a"
    },
    preventDefault: () => { },
    stopImmediatePropagation: () => { },
    stopPropagation: () => { }
  };
  seChoice.onKeyDown(event as any);
  expect(question.choices.map(c => c.value)).toEqual(["item1", "item2"]);

  event.target.innerText = "\n";
  seChoice.onKeyDown(event as any);
  expect(question.choices.map(c => c.value)).toEqual(["item2"]);
});

test("StringEditorConnector for new choice, Bug#4292", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: [{ value: "01", text: "item1" }, { value: "02", text: "item2" }] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const connectorNewItem = StringEditorConnector.get(question.choices[1].locText);
  let eventValue, eventText;
  let eventCounter = 0;
  creator.onItemValueAdded.add((sender, options) => {
    eventCounter++;
    eventValue = options.newItem.value;
    eventText = options.newItem.text;
  });

  connectorNewItem.onEditComplete.fire(null, {});
  expect(question.choices, "Enter on the last choice focuses the new item row").toHaveLength(2);
  new ItemValueWrapperViewModel(creator, question, question.newItem);
  const editor = new StringEditorViewModelBase(question.newItem.locText, creator);
  editor.onBlur({ target: { innerText: "item3", innerHTML: "item3", textContent: "item3", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(question.choices).toHaveLength(2);
  editor.onBlur({ target: { innerText: "Apple", innerHTML: "Apple", textContent: "Apple", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(question.choices).toHaveLength(3);
  const newItem = question.choices[2];
  expect(newItem.value).toBe("03");
  expect(newItem.text).toBe("Apple");
  expect(eventCounter).toBe(1);
  expect(eventValue).toBe("03");
  expect(eventText).toBe("Apple");
});

test("StringEditorConnector for multiple text questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "multipletext", name: "q1", "items": [{ "name": "text1" }, { "name": "text2" }] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMultipleTextModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorTitle = StringEditorConnector.get(question.locTitle);
  var connectorItem1 = StringEditorConnector.get(question.items[0].locTitle);
  var connectorItem2 = StringEditorConnector.get(question.items[1].locTitle);
  var activeLocString;
  connectorTitle.onDoActivate.add(sender => activeLocString = sender);
  connectorItem1.onDoActivate.add(sender => activeLocString = sender);
  connectorItem2.onDoActivate.add(sender => activeLocString = sender);

  connectorTitle.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.items[0].locTitle);
  connectorItem1.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.items[1].locTitle);
  connectorItem2.onEditComplete.fire(null, {});
  expect(question.items.map(c => c.name)).toEqual(["text1", "text2", "text3"]);
  var connectorItem3 = StringEditorConnector.get(question.items[2].locTitle);
  connectorItem3.onDoActivate.add(sender => activeLocString = sender);

  connectorItem2.onBackspaceEmptyString.fire(null, {});
  expect(question.items.map(c => c.name)).toEqual(["text1", "text3"]);
  expect(activeLocString).toEqual(question.items[0].locTitle);

  connectorItem1.onBackspaceEmptyString.fire(null, {});
  expect(question.items.map(c => c.name)).toEqual(["text3"]);
  expect(activeLocString).toEqual(question.items[0].locTitle);

  connectorItem3.onBackspaceEmptyString.fire(null, {});
  expect(question.items.map(c => c.name)).toEqual([]);
});

test("StringEditorConnector for matrix questions (columns)", (): any => {
  const creator = new CreatorTester();
  creator.maxColumns = 3;
  creator.JSON = {
    elements: [
      { type: "matrix", name: "q1", columns: ["Column 1", "Column 2"], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as any;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorTitle = StringEditorConnector.get(question.locTitle);
  var connectorItem1 = StringEditorConnector.get(question.columns[0].locText);
  var connectorItem2 = StringEditorConnector.get(question.columns[1].locText);
  var activeLocString;
  connectorTitle.onDoActivate.add(sender => activeLocString = sender);
  connectorItem1.onDoActivate.add(sender => activeLocString = sender);
  connectorItem2.onDoActivate.add(sender => activeLocString = sender);

  connectorTitle.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.columns[0].locText);
  connectorItem1.onEditComplete.fire(null, {});
  expect(activeLocString).toEqual(question.columns[1].locText);
  connectorItem2.onEditComplete.fire(null, {});
  expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 2", "Column 3"]);
  var connectorItem3 = StringEditorConnector.get(question.columns[2].locText);
  connectorItem3.onDoActivate.add(sender => activeLocString = sender);

  connectorItem3.onEditComplete.fire(null, {});
  expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 2", "Column 3"]);

  connectorItem2.onBackspaceEmptyString.fire(null, {});
  expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 3"]);
  expect(activeLocString).toEqual(question.columns[0].locText);

  connectorItem1.onBackspaceEmptyString.fire(null, {});
  expect(question.columns.map(c => c.value)).toEqual(["Column 3"]);
  expect(activeLocString).toEqual(question.columns[0].locText);

  connectorItem3.onBackspaceEmptyString.fire(null, {});
  expect(question.columns.map(c => c.value)).toEqual([]);
});

test("StringEditorConnector for matrixdropdown questions (columns)", (): any => {
  const creator = new CreatorTester();
  creator.maxColumns = 3;
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q2", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] },
      { type: "matrixdynamic", name: "q3", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] }
    ]
  };
  const allQuestions = creator.survey.getAllQuestions();

  for (var i = 0; i < allQuestions.length; i++) {
    const question = allQuestions[i] as any;
    var locStringProperty = (i == 0) ? "locText" : "locTitle";
    creator.selectElement(question);

    const questionAdorner = new QuestionAdornerViewModel(
      creator,
      question,
      <any>undefined
    );
    var connectorTitle = StringEditorConnector.get(question.locTitle);
    var connectorItem1 = StringEditorConnector.get(question.columns[0].locTitle);
    var connectorItem2 = StringEditorConnector.get(question.columns[1].locTitle);
    var activeLocString;
    connectorTitle.onDoActivate.add(sender => activeLocString = sender);
    connectorItem1.onDoActivate.add(sender => activeLocString = sender);
    connectorItem2.onDoActivate.add(sender => activeLocString = sender);

    connectorTitle.onEditComplete.fire(null, {});
    expect(activeLocString).toEqual(question.columns[0].locTitle);
    connectorItem1.onEditComplete.fire(null, {});
    expect(activeLocString).toEqual(question.columns[1].locTitle);
    connectorItem2.onEditComplete.fire(null, {});
    expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 2", "Column 3"]);
    var connectorItem3 = StringEditorConnector.get(question.columns[2].locTitle);
    connectorItem3.onDoActivate.add(sender => activeLocString = sender);
    connectorItem3.onEditComplete.fire(null, {});
    expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 2", "Column 3"]);

    connectorItem2.onBackspaceEmptyString.fire(null, {});
    expect(question.columns.map(c => c.value)).toEqual(["Column 1", "Column 3"]);
    expect(activeLocString).toEqual(question.columns[0].locTitle);

    connectorItem1.onBackspaceEmptyString.fire(null, {});
    expect(question.columns.map(c => c.value)).toEqual(["Column 3"]);
    expect(activeLocString).toEqual(question.columns[0].locTitle);

    connectorItem3.onBackspaceEmptyString.fire(null, {});
    expect(question.columns.map(c => c.value)).toEqual([]);
  }
});

test("StringEditorConnector for matrixdropdown - auto generate title on adding column", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q1", columns: [{ name: "col1", title: "Column 1" }, { name: "col2", title: "Column 2" }], rows: ["Row 1"] },
      { type: "matrixdynamic", name: "q2", columns: [{ name: "col1", title: "Column 1" }, { name: "col2", title: "Column 2" }] }
    ]
  };
  const allQuestions = creator.survey.getAllQuestions();

  for (var i = 0; i < allQuestions.length; i++) {
    const question = allQuestions[i] as any;
    creator.selectElement(question);

    const questionAdorner = new QuestionAdornerViewModel(
      creator,
      question,
      <any>undefined
    );
    var connectorItem2 = StringEditorConnector.get(question.columns[1].locTitle);
    connectorItem2.onEditComplete.fire(null, {});
    expect(question.columns).toHaveLength(3);
    expect(question.columns[2].name).toEqual("col3");
    expect(question.columns[2].title).toEqual("Column 3");
  }
});

test("StringEditorConnector for matrix questions (rows)", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "matrix", name: "q1", columns: ["Column 1", "Column 2"], rows: ["Row 1", "Row 2"] },
      { type: "matrixdropdown", name: "q1", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] },
    ]
  };
  const allQuestions = creator.survey.getAllQuestions();

  for (var i = 0; i < allQuestions.length; i++) {
    const question = allQuestions[i] as any;
    creator.selectElement(question);
    creator.maxRows = 3;

    const questionAdorner = new QuestionAdornerViewModel(
      creator,
      question,
      <any>undefined
    );
    var connectorTitle = StringEditorConnector.get(question.locTitle);
    var connectorItem1 = StringEditorConnector.get(question.rows[0].locText);
    var connectorItem2 = StringEditorConnector.get(question.rows[1].locText);
    var activeLocString;
    connectorTitle.onDoActivate.add(sender => activeLocString = sender);
    connectorItem1.onDoActivate.add(sender => activeLocString = sender);
    connectorItem2.onDoActivate.add(sender => activeLocString = sender);

    connectorItem1.onEditComplete.fire(null, {});
    expect(activeLocString).toEqual(question.rows[1].locText);
    connectorItem2.onEditComplete.fire(null, {});
    expect(question.rows.map(c => c.value)).toEqual(["Row 1", "Row 2", "Row 3"]);
    var connectorItem3 = StringEditorConnector.get(question.rows[2].locText);
    connectorItem3.onDoActivate.add(sender => activeLocString = sender);
    connectorItem3.onEditComplete.fire(null, {});
    expect(question.rows.map(c => c.value)).toEqual(["Row 1", "Row 2", "Row 3"]);

    connectorItem2.onBackspaceEmptyString.fire(null, {});
    expect(question.rows.map(c => c.value)).toEqual(["Row 1", "Row 3"]);
    expect(activeLocString).toEqual(question.rows[0].locText);

    connectorItem1.onBackspaceEmptyString.fire(null, {});
    expect(question.rows.map(c => c.value)).toEqual(["Row 3"]);
    expect(activeLocString).toEqual(question.rows[0].locText);

    connectorItem3.onBackspaceEmptyString.fire(null, {});
    expect(question.rows.map(c => c.value)).toEqual([]);
  }
});

test("StringEditorConnector for matrix - onItemValueAdded event", (): any => {
  const creator = new CreatorTester();

  var log = "";

  creator.onItemValueAdded.add((sender, options) => {
    log += (options.element as QuestionMatrixModel).name + ":" + options.itemValues.map(c => c.title).join(",") + "+" + options.newItem.title;
  });
  creator.JSON = {
    elements: [
      { type: "matrix", name: "q1", columns: ["Column 1", "Column 2"], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as any;
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  var connectorItemC1 = StringEditorConnector.get(question.columns[0].locText);
  var connectorItemC2 = StringEditorConnector.get(question.columns[1].locText);
  var connectorItemR1 = StringEditorConnector.get(question.rows[0].locText);
  var connectorItemR2 = StringEditorConnector.get(question.rows[1].locText);

  connectorItemC1.onEditComplete.fire(null, {});
  expect(log).toEqual("");
  connectorItemC2.onEditComplete.fire(null, {});
  expect(log).toEqual("q1:Column 1,Column 2,Column 3+Column 3");

  log = "";

  connectorItemR1.onEditComplete.fire(null, {});
  expect(log).toEqual("");
  connectorItemR2.onEditComplete.fire(null, {});
  expect(log).toEqual("q1:Row 1,Row 2,Row 3+Row 3");
});

test("StringEditorConnector for matrix - onMatrixColumnAdded event", (): any => {
  const creator = new CreatorTester();

  var log = "";

  creator.onMatrixColumnAdded.add((sender, options) => {
    log += options.matrix.name + ":" + options.columns.map(c => c.name).join(",") + "+" + options.newColumn.title;
  });
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q1", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as any;
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );

  var connectorItemC1 = StringEditorConnector.get(question.columns[0].locTitle);
  var connectorItemC2 = StringEditorConnector.get(question.columns[1].locTitle);

  connectorItemC1.onEditComplete.fire(null, {});
  expect(log).toEqual("");
  connectorItemC2.onEditComplete.fire(null, {});
  expect(log).toEqual("q1:Column 1,Column 2,Column 3+Column 3");
});

test("StringEditor on property value changing", () => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", title: "q", name: "q1", choices: ["item1", "item2"] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  var stringEditorQuestion = new StringEditorViewModelBase(question.locTitle, creator);
  var eventRaised = 0;
  creator.onBeforePropertyChanged.add((sender, options) => {
    if (!!options.oldValue && options.propertyName === "title" && options.element == question) {
      eventRaised++;
      if (options.newValue == "a") {
        options.newValue = "b";
      }
    }
  });
  var event = { target: { innerText: "a", setAttribute: () => { }, removeAttribute: () => { } } };
  stringEditorQuestion.onBlur(event);
  expect(eventRaised).toEqual(1);
  expect(question.locTitle.text).toEqual("b");

  var event = { target: { innerText: "c", setAttribute: () => { }, removeAttribute: () => { } } };
  stringEditorQuestion.onBlur(event);
  expect(eventRaised).toEqual(2);
  expect(question.locTitle.text).toEqual("c");
});

test("StringEditor onPropertyGetReadOnly for radio/checkbox - https://github.com/surveyjs/survey-creator/issues/3658", () => {
  const creator = new CreatorTester();
  const survey: SurveyModel = new SurveyModel({
    pages: [
      {
        elements: [
          { name: "q", type: "checkbox", choices: [1, 2, 3], showOtherItem: true }
        ]
      }
    ]
  });

  const question = survey.getQuestionByName("q") as QuestionCheckboxModel;
  const locStrOtherItem: LocalizableString = question.otherItem.locText;
  var stringEditorSurveyTitle = new StringEditorViewModelBase(locStrOtherItem, creator);

  creator.onPropertyGetReadOnly.add((sender, options) => {
    if (options.property.name === "otherText" && options.element.getType() === "checkbox") {
      options.readOnly = true;
    }
  });

  expect(stringEditorSurveyTitle.contentEditable).toBeFalsy();
});

test("StringEditor multiline paste for selectbase questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2", "item3"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItem2 = StringEditorConnector.get(question.choices[1].locText);

  connectorItem2.onTextChanging.fire(null, { value: "\na\nb\r\nc\n" });
  expect(question.choices.map(c => c.text)).toEqual(["item1", "a", "b", "c", "item3"]);
  expect(question.choices.map(c => c.value)).toEqual(["item1", "item4", "item5", "item6", "item3"]);
});

test("StringEditor multiline paste with tabs and empty lines for selectbase questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2", "item3"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItem2 = StringEditorConnector.get(question.choices[1].locText);

  connectorItem2.onTextChanging.fire(null, { value: "\n\t\t\n\ta\t\nb\r\n\n" });
  expect(question.choices.map(c => c.text)).toEqual(["item1", "a", "b", "item3"]);
});

test("StringEditor multiline paste for selectbase questions - inplaceEditChoiceValues", (): any => {
  const creator = new CreatorTester();
  creator.inplaceEditChoiceValues = true;
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2", "item3"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItem2 = StringEditorConnector.get(question.choices[1].locText);

  connectorItem2.onTextChanging.fire(null, { value: "\na\nb\r\nc\n" });
  expect(question.choices.map(c => c.text)).toEqual(["item1", "a", "b", "c", "item3"]);
  expect(question.choices.map(c => c.value)).toEqual(["item1", "a", "b", "c", "item3"]);
});

test("StringEditor multiline paste for multipletext questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "multipletext", name: "q1", "items": [{ "name": "text1" }, { "name": "text2" }] }
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMultipleTextModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItem2 = StringEditorConnector.get(question.items[1].locTitle);

  connectorItem2.onTextChanging.fire(null, { value: "a\nb\r\nc" });
  expect(question.items.map(c => c.name)).toEqual(["text1", "a", "b", "c"]);
});

test("StringEditor multiline paste for matrix questions", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q1", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMatrixDropdownModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItemCol = StringEditorConnector.get(question.columns[1].locTitle);
  var connectorItemRow = StringEditorConnector.get(question.rows[0].locText);

  connectorItemCol.onTextChanging.fire(null, { value: "a\nb\r\nc" });
  expect(question.columns.map(c => c.title)).toEqual(["Column 1", "a", "b", "c"]);

  connectorItemRow.onTextChanging.fire(null, { value: "a\nb\r\nc" });
  expect(question.rows.map(c => c.text)).toEqual(["a", "b", "c", "Row 2"]);
});
test("Support for creator.storeSjsVersion", (): any => {
  const creator = new CreatorTester();
  expect(creator.JSON["sjsVersion"]).toBeFalsy();
  expect(creator.text.indexOf("sjsVersion") > 0).toBeFalsy();
  creator.storeSjsVersion = true;
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  expect(creator.JSON["sjsVersion"]).toBeTruthy();
  expect(creator.text.indexOf("sjsVersion") > 0).toBeTruthy();
  creator.storeSjsVersion = false;
  expect(creator.JSON["sjsVersion"]).toBeFalsy();
  expect(creator.text.indexOf("sjsVersion") > 0).toBeFalsy();
});
test("StringEditor Navigator - supported types", (): any => {
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionTextModel("q") })).toBeFalsy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionMultipleTextModel("q") })).toBeTruthy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionMatrixDropdownModel("q") })).toBeTruthy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionMatrixDynamicModel("q") })).toBeTruthy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionMatrixModel("q") })).toBeTruthy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionRadiogroupModel("q") })).toBeTruthy();
  expect(StringItemsNavigatorBase.setQuestion(<any>{ element: new QuestionImagePickerModel("q") })).toBeFalsy();
});
test("Test string editor inplaceEditChoiceValues without Creator", (): any => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "q0",
            "choices": [
              "item1",
              "item2"
            ]
          }
        ]
      }
    ]
  });

  var itemValue;
  const q0 = <QuestionRadiogroupModel>survey.getQuestionByName("q0");
  itemValue = q0.choices[0];
  var seChoice = new StringEditorViewModelBase(itemValue.locText);
  expect(itemValue.text).toEqual("item1");
  expect(seChoice.contentEditable).toBeTruthy();
  seChoice.onBlur({ target: { innerText: "newItem", innerHTML: "newItem", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.locText.text).toEqual("newItem");
  expect(itemValue.value).toEqual("item1");
  expect(itemValue.text).toEqual("newItem");

  var otherItem;
  const q1 = <QuestionRadiogroupModel>survey.getQuestionByName("q0");
  otherItem = q1.otherItem;
  var seChoiceOther = new StringEditorViewModelBase(otherItem.locText);
  expect(otherItem.text).toEqual("Other (describe)");
  seChoiceOther.onBlur({ target: { innerText: "Other changed", innerHTML: "Other changed", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(otherItem.locText.text).toEqual("Other changed");
  expect(q0.otherText).toEqual("Other changed");
});

test("Test string editor description clear (with EOL)", (): any => {
  const survey = new SurveyModel({
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "title": "title",
            "description": "desc",
            "name": "q0",
            "choices": ["i1", "i2"]
          }
        ]
      }
    ]
  });

  const q0 = survey.getQuestionByName("q0");
  const itemValue = q0.choices[0];
  var seChoice = new StringEditorViewModelBase(itemValue.locText);
  var seDescription = new StringEditorViewModelBase(q0.locDescription);
  expect(itemValue.text).toEqual("i1");
  seChoice.onBlur({ target: { innerText: "new\nTitle", innerHTML: "new\nTitle", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(itemValue.text).toEqual("newTitle");

  expect(q0.description).toEqual("desc");
  seDescription.onBlur({ target: { innerText: "new\nDesc", innerHTML: "new\nDesc", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(q0.locDescription.text).toEqual("new\nDesc");

  seDescription.onBlur({ target: { innerText: "\n", innerHTML: "\n", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(q0.locDescription.text).toEqual("");
});

test("StringEditor multiline paste for selectbase questions should respect creator.maxChoices", (): any => {
  const creator = new CreatorTester();
  creator.maxChoices = 4;
  creator.JSON = {
    elements: [
      { type: "radiogroup", name: "q1", choices: ["item1", "item2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  var connectorItem2 = StringEditorConnector.get(question.choices[0].locText);

  connectorItem2.onTextChanging.fire(null, { value: "\na\nb\r\nc\nd\n" });
  expect(question.choices.map(c => c.text)).toEqual(["a", "b", "c", "item2"]);
  expect(question.choices.map(c => c.value)).toEqual(["item3", "item4", "item5", "item2"]);
});

test("onCollectionItemDeleting should fire when removing matrix columns via design surface", (): any => {
  const creator = new CreatorTester();
  let deletingLog: string[] = [];
  creator.onCollectionItemDeleting.add((sender, options) => {
    deletingLog.push(options.propertyName + ":" + options.item.value);
    if (options.collection.length === 1) {
      options.allow = false;
    }
  });
  creator.JSON = {
    elements: [
      { type: "matrix", name: "q1", columns: ["Column 1", "Column 2"], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMatrixModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const connectorCol1 = StringEditorConnector.get(question.columns[0].locText);
  const connectorCol2 = StringEditorConnector.get(question.columns[1].locText);

  // Remove column 2 via backspace - should fire onCollectionItemDeleting
  connectorCol2.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("columns:Column 2");
  expect(question.columns.map(c => c.value)).toEqual(["Column 1"]);

  // Try removing the last column - should be prevented by the callback
  deletingLog = [];
  connectorCol1.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("columns:Column 1");
  expect(question.columns.map(c => c.value)).toEqual(["Column 1"]);
});

test("onCollectionItemDeleting should fire when removing matrix rows via design surface", (): any => {
  const creator = new CreatorTester();
  let deletingLog: string[] = [];
  creator.onCollectionItemDeleting.add((sender, options) => {
    deletingLog.push(options.propertyName + ":" + options.item.value);
    if (options.collection.length === 1) {
      options.allow = false;
    }
  });
  creator.JSON = {
    elements: [
      { type: "matrix", name: "q1", columns: ["Column 1", "Column 2"], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMatrixModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const connectorRow1 = StringEditorConnector.get(question.rows[0].locText);
  const connectorRow2 = StringEditorConnector.get(question.rows[1].locText);

  // Remove row 2 via backspace - should fire onCollectionItemDeleting
  connectorRow2.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("rows:Row 2");
  expect(question.rows.map(r => r.value)).toEqual(["Row 1"]);

  // Try removing the last row - should be prevented by the callback
  deletingLog = [];
  connectorRow1.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("rows:Row 1");
  expect(question.rows.map(r => r.value)).toEqual(["Row 1"]);
});

test("onCollectionItemDeleting should fire when removing matrixdropdown columns via design surface", (): any => {
  const creator = new CreatorTester();
  let deletingLog: string[] = [];
  creator.onCollectionItemDeleting.add((sender, options) => {
    deletingLog.push(options.propertyName + ":" + options.item.name);
    if (options.collection.length === 1) {
      options.allow = false;
    }
  });
  creator.JSON = {
    elements: [
      { type: "matrixdropdown", name: "q1", columns: [{ name: "Column 1" }, { name: "Column 2" }], rows: ["Row 1", "Row 2"] },
    ]
  };
  const question = creator.survey.getQuestionByName("q1") as QuestionMatrixDropdownModel;
  creator.selectElement(question);

  const questionAdorner = new QuestionAdornerViewModel(
    creator,
    question,
    <any>undefined
  );
  const connectorCol1 = StringEditorConnector.get(question.columns[0].locTitle);
  const connectorCol2 = StringEditorConnector.get(question.columns[1].locTitle);

  // Remove column 2 via backspace - should fire onCollectionItemDeleting
  connectorCol2.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("columns:Column 2");
  expect(question.columns.map(c => c.name)).toEqual(["Column 1"]);

  // Try removing the last column - should be prevented by the callback
  deletingLog = [];
  connectorCol1.onBackspaceEmptyString.fire(null, {});
  expect(deletingLog).toContain("columns:Column 1");
  expect(question.columns.map(c => c.name)).toEqual(["Column 1"]);
});

test("StringEditor: typing into the new item row adds a choice", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }] };
  const question = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  expect(question.visibleChoices.indexOf(question.newItem) > -1).toBeTruthy();
  const newItem = question.newItem;
  new ItemValueWrapperViewModel(creator, question, newItem);
  expect(newItem.text).toBe("Item 3");
  const editor = new StringEditorViewModelBase(newItem.locText, creator);
  expect(editor.contentEditable).toBeTruthy();
  const target = (text: string) => ({ innerText: text, innerHTML: text, textContent: text, setAttribute: () => { }, removeAttribute: () => { } });

  editor.onBlur({ target: target("Item 3") });
  expect(question.choices.length, "the placeholder text is not a choice").toBe(2);
  editor.onBlur({ target: target("") });
  expect(question.choices.length, "an empty text is not a choice").toBe(2);

  const blurTarget = target("Apple");
  editor.onBlur({ target: blurTarget });
  expect(question.choices.length).toBe(3);
  expect(question.choices[2].text).toBe("Apple");
  expect(question.choices[2].value).toBe("Item 3");
  expect(question.newItem, "the new item row stays").toBe(newItem);
  expect(newItem.text, "the new item row offers the next text").toBe("Item 4");
  expect(blurTarget.innerText, "the row shows the placeholder again").toBe("Item 4");

  creator.undo();
  expect(question.choices.length, "one undo step").toBe(2);
});

test("StringEditor: the new item row is read-only when a choice can't be added", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "radiogroup", name: "q1", choices: ["Item 1", "Item 2"] }] };
  const question = <QuestionRadiogroupModel>creator.survey.getQuestionByName("q1");
  question.visibleChoices;
  const editor = new StringEditorViewModelBase(question.newItem.locText, creator);
  expect(editor.contentEditable).toBeTruthy();

  creator.maxChoices = 2;
  expect(editor.contentEditable, "maxChoices is reached").toBeFalsy();
  creator.maxChoices = 0;

  creator.onCollectionItemAllowOperations.add((_, options) => { options.allowAdd = false; });
  expect(editor.contentEditable, "adding is not allowed").toBeFalsy();
  editor.onBlur({ target: { innerText: "Apple", innerHTML: "Apple", textContent: "Apple", setAttribute: () => { }, removeAttribute: () => { } } });
  expect(question.choices.length).toBe(2);
});

test("StringEditor: typing into None, Other or Select All adds that choice", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "checkbox", name: "q1", choices: ["Item 1", "Item 2"] }] };
  const question = <QuestionCheckboxModel>creator.survey.getQuestionByName("q1");
  const target = (text: string) => ({ innerText: text, innerHTML: text, textContent: text, setAttribute: () => { }, removeAttribute: () => { } });

  const noneEditor = new StringEditorViewModelBase(question.noneItem.locText, creator);
  expect(noneEditor.contentEditable).toBeTruthy();
  noneEditor.onBlur({ target: target(question.noneItem.text) });
  expect(question.showNoneItem, "the default None text does not add the choice").toBeFalsy();
  noneEditor.onBlur({ target: target("") });
  expect(question.showNoneItem, "an empty None text does not add the choice").toBeFalsy();
  noneEditor.onBlur({ target: target("Nothing") });
  expect(question.showNoneItem).toBeTruthy();
  expect(question.noneText).toBe("Nothing");
  creator.undo();
  expect(question.showNoneItem, "one undo step").toBeFalsy();

  const otherEditor = new StringEditorViewModelBase(question.otherItem.locText, creator);
  otherEditor.onBlur({ target: target("Something else") });
  expect(question.showOtherItem).toBeTruthy();
  expect(question.otherText).toBe("Something else");

  const selectAllEditor = new StringEditorViewModelBase(question.selectAllItem.locText, creator);
  selectAllEditor.onBlur({ target: target("Check all") });
  expect(question.showSelectAllItem).toBeTruthy();
  expect(question.selectAllText).toBe("Check all");
});

test("StringEditor: Enter on the last choice focuses the new item row", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "radiogroup", name: "q1", choices: ["item1", "item2"] }] };
  const question = creator.survey.getQuestionByName("q1") as QuestionRadiogroupModel;
  creator.selectElement(question);
  const questionAdorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
  StringItemsNavigatorBase.setQuestion(questionAdorner);

  let activeLocString;
  StringEditorConnector.get(question.newItem.locText).onDoActivate.add(sender => activeLocString = sender);
  StringEditorConnector.get(question.choices[1].locText).onEditComplete.fire(null, {});
  expect(question.choices.map(c => c.value)).toEqual(["item1", "item2"]);
  expect(activeLocString).toEqual(question.newItem.locText);
});
