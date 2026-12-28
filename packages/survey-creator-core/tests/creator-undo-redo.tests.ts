import {
  settings as surveySettings, Serializer
} from "survey-core";
import { TabDesignerPlugin } from "../src/components/tabs/designer-plugin";
import { CreatorTester } from "./creator-tester";
import { UndoRedoAction } from "../src/plugins/undo-redo/undo-redo-manager";
import { PageAdorner } from "../src/components/page";

test("canUndo/canRedo functions ", (): any => {
  const creator = new CreatorTester();
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  expect(creator.undoRedoManager.canRedo()).toBeFalsy();
  creator.survey.title = "My title";
  expect(creator.undoRedoManager.canUndo()).toBeTruthy();
  expect(creator.undoRedoManager.canRedo()).toBeFalsy();
  creator.undo();
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  expect(creator.undoRedoManager.canRedo()).toBeTruthy();
  creator.redo();
  expect(creator.undoRedoManager.canUndo()).toBeTruthy();
  expect(creator.undoRedoManager.canRedo()).toBeFalsy();
});

test("undo/redo actions enabled", (): any => {
  const creator = new CreatorTester();
  const undoAction = creator.toolbar.getActionById("action-undo");
  const redoAction = creator.toolbar.getActionById("action-redo");
  expect(undoAction.enabled).toBeFalsy();
  expect(redoAction.enabled).toBeFalsy();
  creator.survey.title = "My title";
  expect(undoAction.enabled).toBeTruthy();
  expect(redoAction.enabled).toBeFalsy();
  creator.undo();
  expect(undoAction.enabled).toBeFalsy();
  expect(redoAction.enabled).toBeTruthy();
  creator.redo();
  expect(undoAction.enabled).toBeTruthy();
  expect(redoAction.enabled).toBeFalsy();
});

test("Undo/redo question removed from last page", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "question1"
          }
        ]
      },
      {
        "name": "page2",
        "elements": [
          {
            "type": "text",
            "name": "question2"
          }
        ]
      }
    ]
  };
  expect(creator.survey.getAllQuestions()).toHaveLength(2);
  expect(creator.survey.pages).toHaveLength(2);
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  expect(creator.undoRedoManager.canRedo()).toBeFalsy();

  let lastActions: UndoRedoAction[] = [];
  const prevCallback = creator.undoRedoManager.changesFinishedCallback;
  creator.undoRedoManager.changesFinishedCallback = (actions: UndoRedoAction[], isUndo: boolean) => {
    // The page deletion is made while the question deletion is reported: it is reported in a call of its own
    lastActions.push(...actions);
    prevCallback(actions, isUndo);
  };

  creator.deleteElement(creator.survey.getQuestionByName("question2"));
  expect(creator.survey.getAllQuestions()).toHaveLength(1);
  expect(creator.survey.pages).toHaveLength(1);
  expect(creator.undoRedoManager.canUndo()).toBeTruthy();
  expect(creator.undoRedoManager.canRedo()).toBeFalsy();

  expect(lastActions.length).toBe(2);
  expect(lastActions[0].getChanges().propertyName).toBe("elements");
  expect(lastActions[1].getChanges().propertyName).toBe("pages");

  creator.undo();
  expect(creator.survey.getAllQuestions()).toHaveLength(2);
  expect(creator.survey.pages).toHaveLength(2);
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  expect(creator.undoRedoManager.canRedo()).toBeTruthy();

  creator.undoRedoManager.changesFinishedCallback = prevCallback;
});
test("undo/redo add new page", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "text", name: "question1" }]
  };
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  expect(creator.survey.pageCount).toEqual(1);
  expect(creator.survey.pages[0].name).toEqual("page1");
  expect(designerPlugin.model.newPage.name).toEqual("page2");
  let newPageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  newPageModel.isGhost = true;
  newPageModel.addNewQuestion(newPageModel, null);
  newPageModel.isGhost = false;
  expect(creator.survey.pageCount).toEqual(2);
  expect(creator.survey.pages[1].name).toEqual("page2");
  expect(designerPlugin.model.newPage.name).toEqual("page3");

  newPageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  newPageModel.isGhost = true;
  newPageModel.addNewQuestion(newPageModel, null);
  newPageModel.isGhost = false;
  expect(creator.survey.pageCount).toEqual(3);
  expect(creator.survey.pages[2].name).toEqual("page3");
  expect(designerPlugin.model.newPage.name).toEqual("page4");
  creator.undo();
  creator.undo();
  creator.undo();
  expect(creator.survey.pageCount).toEqual(1);
  expect(creator.survey.pages[0].name).toEqual("page1");
  expect(designerPlugin.model.newPage.name).toEqual("page2");
  expect(designerPlugin.model.pagesController.pages).toHaveLength(1);
});
test("undo/redo add new page, via page model by adding new question", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "text", name: "question1" }]
  };
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  expect(creator.survey.pageCount).toEqual(1);
  expect(creator.survey.pages[0].name).toEqual("page1");
  expect(designerPlugin.model.newPage.name).toEqual("page2");
  let pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.isGhost = true;
  pageModel.addNewQuestion(pageModel, null);
  expect(creator.survey.pageCount).toEqual(2);
  expect(creator.survey.pages[1].name).toEqual("page2");
  expect(creator.survey.pages[1].elements).toHaveLength(1);
  expect(creator.survey.pages[1].elements[0].name).toEqual("question2");
  expect(designerPlugin.model.newPage.name).toEqual("page3");

  pageModel = new PageAdorner(creator, designerPlugin.model.newPage);
  pageModel.isGhost = true;
  pageModel.addNewQuestion(pageModel, null);
  expect(creator.survey.pageCount).toEqual(3);
  expect(creator.survey.pages[2].name).toEqual("page3");
  expect(creator.survey.pages[2].elements).toHaveLength(1);
  expect(creator.survey.pages[2].elements[0].name).toEqual("question3");
  expect(designerPlugin.model.newPage.name).toEqual("page4");
  creator.undo();
  creator.undo();
  expect(creator.survey.pageCount).toEqual(1);
  expect(creator.survey.pages[0].name).toEqual("page1");
  expect(designerPlugin.model.newPage.name).toEqual("page2");
});
test("undo/redo make sure that the deleting element is not active", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "question1" },
      { type: "text", name: "question2" }
    ]
  };
  creator.clickToolboxItem({ type: "text", name: "question3" });
  expect(creator.selectedElementName).toEqual("question3");
  creator.undo();
  expect(creator.selectedElementName).toEqual("survey");
  expect(creator.survey.pages).toHaveLength(1);
  creator.survey.addNewPage("page2");
  creator.selectElement(creator.survey.pages[1]);
  expect(creator.selectedElementName).toEqual("page2");
  expect(creator.survey.pages).toHaveLength(2);
  creator.undo();
  expect(creator.survey.pages).toHaveLength(1);
  expect(creator.selectedElementName).toEqual("survey");
});

test("undo/redo with events", (): any => {
  const creator = new CreatorTester();

  creator.onModified.add(function (sender, options) {
    // We use the question's name to display in the UI dropdown lists so keep it up to date
    if (options.type === "PROPERTY_CHANGED" && options.name === "title") {
      options.target.description = options.newValue;
    }
  });

  creator.clickToolboxItem({ type: "text", name: "question1" });
  expect(creator.selectedElementName).toEqual("question1");
  expect(creator.survey.getAllQuestions()[0].title).toEqual("question1");
  creator.survey.getAllQuestions()[0].title = "nt";
  expect(creator.survey.getAllQuestions()[0].title).toEqual("nt");
  expect(creator.survey.getAllQuestions()[0].description).toEqual("nt");
  creator.undo();
  expect(creator.survey.getAllQuestions()[0].title).toEqual("question1");
  expect(creator.survey.getAllQuestions()[0].description).toEqual("");
});
test("Undo converting question type", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "checkbox", name: "question1", choices: [1, 2] }]
  };
  let q = creator.survey.getQuestionByName("question1");
  creator.selectElement(q);
  creator.convertCurrentQuestion("radiogroup");
  const el = creator.selectedElement;
  expect(el.getType()).toEqual("radiogroup");
  creator.undo();
  q = creator.survey.getQuestionByName("question1");
  expect(q.getType()).toEqual("checkbox");
});
test("Merge Undo for string and text property editors", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "text", name: "question1" }]
  };
  const q = creator.survey.getQuestionByName("question1");
  q.title = "Title 1";
  q.isRequired = true;
  q.title = "Title 11";
  q.title = "Title 111";
  q.title = "Title 1111";
  creator.undo();
  expect(q.title).toEqual("Title 1");
  q.title = "Title 11";
  q.title = "Title 1";
  creator.undo();
  expect(q.title).toEqual("Title 11");
  creator.undo();
  expect(q.title).toEqual("Title 1");
  q.visible = false;
  q.visible = true;
  q.visible = false;
  creator.undo();
  expect(q.visible).toBeTruthy();
  creator.undo();
  expect(q.visible).toBeFalsy();
  creator.undo();
  expect(q.visible).toBeTruthy();
  q.name = "q1";
  q.name = "q22";
  creator.undo();
  expect(q.name).toEqual("q1");
  creator.undo();
  expect(q.name).toEqual("question1");
});
test("Undo/redo survey properties", (): any => {
  const creator = new CreatorTester();
  creator.survey.title = "My title";
  creator.survey.description = "My Description";
  creator.undo();
  creator.undo();
  expect(creator.survey.title).toBeFalsy();
  expect(creator.survey.description).toBeFalsy();
  creator.redo();
  expect(creator.survey.title).toEqual("My title");
  expect(creator.survey.description).toBeFalsy();
  creator.redo();
  expect(creator.survey.title).toEqual("My title");
  expect(creator.survey.description).toEqual("My Description");
});
test("Undo/redo question adding/removing", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { pages: [{ name: "page1", title: "Page 1" }] };
  creator.survey.pages[0].addNewQuestion("text", "q1");
  creator.survey.pages[0].addNewQuestion("text", "q2");
  expect(creator.survey.getAllQuestions()).toHaveLength(2);
  creator.undo();
  creator.undo();
  expect(creator.survey.getAllQuestions()).toHaveLength(0);
  creator.redo();
  expect(creator.survey.pages).toHaveLength(1);
  expect(creator.survey.getAllQuestions()).toHaveLength(1);
  creator.redo();
  expect(creator.survey.getAllQuestions()).toHaveLength(2);
  expect(creator.survey.getAllQuestions()[0].name).toEqual("q1");
  expect(creator.survey.getAllQuestions()[1].name).toEqual("q2");
});
test("undo/redo DnD ", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "question1",
            "choices": [
              "item1",
              "item2",
              "item3"
            ]
          },
          {
            "type": "radiogroup",
            "name": "question2",
            "startWithNewLine": false,
            "choices": [
              "item1",
              "item2",
              "item3"
            ]
          }
        ]
      }
    ]
  };

  const q1 = creator.survey.pages[0].elements[0];
  const q2 = creator.survey.pages[0].elements[1];
  creator.dragDropSurveyElements.onDragStart.fire({ dropTarget: q2, draggedElement: q1 }, null);

  creator.survey.pages[0].removeElement(q1);
  creator.survey.pages[0].addElement(q1);
  q2.startWithNewLine = true;
  q1.startWithNewLine = false;

  expect(creator.survey.pages[0].rows.length).toEqual(1);
  creator.dragDropSurveyElements.onDragEnd.fire({ dropTarget: q2 }, { draggedElement: q1 });
  expect(creator.survey.pages[0].rows.length).toEqual(1);
  expect(creator.survey.pages[0].elements.map(e => e.name)).toEqual(["question2", "question1"]);
  creator.undoRedoManager.undo();
  expect(creator.survey.pages[0].elements.map(e => e.name)).toEqual(["question1", "question2"]);
  expect(creator.survey.pages[0].rows.length).toEqual(1);
});
test("undo/redo DnD stops transaction onDragClear", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    "logoPosition": "right",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "radiogroup",
            "name": "question1",
            "choices": [
              "item1",
              "item2",
              "item3"
            ]
          },
          {
            "type": "radiogroup",
            "name": "question2",
            "startWithNewLine": false,
            "choices": [
              "item1",
              "item2",
              "item3"
            ]
          }
        ]
      }
    ]
  };

  const q1 = creator.survey.pages[0].elements[0];
  const q2 = creator.survey.pages[0].elements[1];
  creator.dragDropSurveyElements.onDragStart.fire({ dropTarget: q2, draggedElement: q1 }, {});

  expect(creator.undoRedoManager["transactionCounter"]).toEqual(1);
  expect(creator.undoRedoManager["_preparingTransaction"]).toBeDefined();

  creator.dragDropSurveyElements.onDragClear.fire({ dropTarget: q2, draggedElement: q1 }, {});

  expect(creator.undoRedoManager["transactionCounter"]).toEqual(0);
  expect(creator.undoRedoManager["_preparingTransaction"]).toBe(null);
});
test("Undo restore deleted page and question", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ type: "text", name: "question1" }]
  };
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  const survey = creator.survey;
  expect(survey.pages).toHaveLength(1);
  const pageAdorner = new PageAdorner(creator, designerPlugin.model.newPage);
  pageAdorner.isGhost = true;
  pageAdorner.addNewQuestion(pageAdorner, undefined, "text");
  expect(survey.pages).toHaveLength(2);
  expect(survey.pages[1].questions).toHaveLength(1);
  expect(survey.pages[1].questions[0].name).toBe("question2");
  creator.selectElement(survey.getQuestionByName("question2"));
  expect(creator.selectedElementName).toBe("question2");
  creator.deleteCurrentElement();
  expect(survey.pages).toHaveLength(1);
  creator.undo();
  expect(survey.pages).toHaveLength(2);
  expect(survey.pages[1].questions).toHaveLength(1);
  expect(survey.pages[1].questions[0].name).toBe("question2");
});
test("Undo on removing questions in deleted two pages", (): any => {
  const creator = new CreatorTester();
  creator.JSON = { pages: [{ name: "page1" }] };
  const designerPlugin = <TabDesignerPlugin>(
    creator.getPlugin("designer")
  );
  const survey = creator.survey;
  expect(survey.pages).toHaveLength(1);
  creator.clickToolboxItem({ type: "text" });
  const pageAdorner = new PageAdorner(creator, designerPlugin.model.newPage);
  pageAdorner.isGhost = true;
  pageAdorner.addNewQuestion(pageAdorner, undefined, "text");
  expect(survey.pages).toHaveLength(2);
  creator.selectElement(survey.getQuestionByName("question2"));
  expect(creator.selectedElementName).toBe("question2");
  creator.deleteCurrentElement();
  expect(survey.pages).toHaveLength(1);
  creator.selectElement(survey.getQuestionByName("question1"));
  expect(creator.selectedElementName).toBe("question1");
  creator.deleteCurrentElement();
  expect(survey.pages).toHaveLength(0);
  creator.undo();
  expect(survey.pages).toHaveLength(1);
  expect(survey.pages[0].questions).toHaveLength(1);
  expect(survey.pages[0].questions[0].name).toBe("question1");
  creator.undo();
  expect(survey.pages).toHaveLength(2);
  expect(survey.pages[1].questions).toHaveLength(1);
  expect(survey.pages[1].questions[0].name).toBe("question2");
});
test("Undo changing property on deleting question", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [
      { type: "text", name: "q1", title: "Question 1" }
    ]
  };
  let question = creator.survey.getQuestionByName("q1");
  creator.selectElement(question);
  question.title = "";
  creator.deleteCurrentElement();
  creator.undo();
  creator.undo();
  question = creator.survey.getQuestionByName("q1");
  expect(question.title).toBe("Question 1");
});
test("undo/redo with events", (): any => {
  const creator = new CreatorTester();
  creator.JSON = {
    elements: [{ name: "q1", type: "dropdown" }]
  };
  const mOptions: Array<any> = [];
  creator.onModified.add(function (sender, options) {
    mOptions.push({ type: options.type, className: options.className, oldType: options.oldValue.getType(), newType: options.newValue.getType() });
  });

  creator.selectQuestionByName("q1");
  creator.convertCurrentQuestion("checkbox");
  expect(mOptions).toHaveLength(1);
  creator.undo();
  expect(mOptions).toHaveLength(2);
  expect(mOptions).toStrictEqual([
    { type: "QUESTION_CONVERTED", className: "checkbox", oldType: "dropdown", newType: "checkbox" },
    { type: "QUESTION_CONVERTED", className: "dropdown", oldType: "checkbox", newType: "dropdown" }
  ]);
});
test("Clear undo/redo transactions on settings creator.JSON, bug#6208", (): any => {
  const creator = new CreatorTester();
  const undoAction = creator.toolbar.getActionById("action-undo");
  creator.survey.title = "My title";
  creator.addNewQuestionInPage(() => { });
  expect(creator.undoRedoManager.canUndo()).toBeTruthy();
  expect(undoAction).toBeTruthy();
  expect(undoAction.enabled).toBeTruthy();
  creator.JSON = {};
  expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  expect(undoAction.enabled).toBeFalsy();
});

test("Undo a pop of null from a live array property", (): any => {
  Serializer.addProperty("question", { name: "tags:multiplevalues", choices: ["a", "b"] });
  try {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }] };
    const question = creator.survey.getQuestionByName("q1");
    const tags = question.tags;
    expect(Object.prototype.hasOwnProperty.call(tags, "pop"), "#1: a live array").toBeTruthy();
    tags.push(null);
    tags.pop();
    expect(question.tags.slice(), "#2").toEqual([]);
    expect(() => creator.undo(), "#3: undo").not.toThrow();
    expect(question.tags.slice(), "#4: after undo").toEqual([null]);
    expect(() => creator.redo(), "#5: redo").not.toThrow();
    expect(question.tags.slice(), "#6: after redo").toEqual([]);
  } finally {
    Serializer.removeProperty("question", "tags");
  }
});

describe("Undo/redo of a localizable string in its own locale, Bug#8274", () => {
  const createCreator = (title: any, options: any = {}): CreatorTester => {
    const creator = new CreatorTester(options);
    creator.JSON = { elements: [{ type: "text", name: "q1", title: title }] };
    return creator;
  };
  const getQ1 = (creator: CreatorTester): any => creator.survey.getQuestionByName("q1");
  test("two transactions on the same property within maximumMergeTime stay separate", () => {
    const creator = createCreator("q1 en");
    const q1 = getQ1(creator);
    creator.startUndoRedoTransaction("t1");
    q1.title = "q1 a";
    creator.stopUndoRedoTransaction();
    creator.startUndoRedoTransaction("t2");
    q1.title = "q1 b";
    creator.stopUndoRedoTransaction();
    creator.undo();
    expect(q1.title).toBe("q1 a");
    creator.undo();
    expect(q1.title).toBe("q1 en");
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  });
  test("a de edit and an en edit of the same title do not merge", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de" });
    const q1 = getQ1(creator);
    q1.title = "q1 en edited";
    q1.locTitle.setLocaleText("de", "q1 de edited");
    expect(q1.locTitle.getJson()).toEqual({ default: "q1 en edited", de: "q1 de edited" });
    creator.undo();
    expect(q1.locTitle.getJson(), "undo #1").toEqual({ default: "q1 en edited", de: "q1 de" });
    creator.undo();
    expect(q1.locTitle.getJson(), "undo #2").toEqual({ default: "q1 en", de: "q1 de" });
    creator.redo();
    creator.redo();
    expect(q1.locTitle.getJson(), "redo").toEqual({ default: "q1 en edited", de: "q1 de edited" });
  });
  test("typing in one locale merges into one undo step", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de" });
    const q1 = getQ1(creator);
    q1.locTitle.setLocaleText("de", "q1 de 1");
    q1.locTitle.setLocaleText("de", "q1 de 12");
    q1.locTitle.setLocaleText("de", "q1 de 123");
    creator.undo();
    expect(q1.locTitle.getJson()).toEqual({ default: "q1 en", de: "q1 de" });
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
  });
  test("an edit in the current non-default locale that has no text yet, storeDuplicatedTranslations", () => {
    const creator = new CreatorTester();
    creator.JSON = { locale: "de", elements: [{ type: "text", name: "q1", title: "q1 en" }] };
    const q1 = getQ1(creator);
    surveySettings.localization.storeDuplicatedTranslations = true;
    try {
      q1.title = "q1 de";
      expect(q1.locTitle.getJson()).toEqual({ default: "q1 en", de: "q1 de" });
      creator.undo();
      expect(q1.locTitle.getJson(), "undo: the de text is removed, not set to the default text").toBe("q1 en");
      creator.redo();
      expect(q1.locTitle.getJson(), "redo").toEqual({ default: "q1 en", de: "q1 de" });
    } finally {
      surveySettings.localization.storeDuplicatedTranslations = false;
    }
  });
  test("a new default text deletes an equal translation: the deletion is an undo step of its own, undo brings it back", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de", fr: "q1 fr" });
    const q1 = getQ1(creator);
    q1.title = "q1 de";
    expect(q1.locTitle.getJson()).toEqual({ default: "q1 de", fr: "q1 fr" });
    creator.undo();
    expect(q1.locTitle.getJson(), "undo #1: the default text").toEqual({ default: "q1 en", fr: "q1 fr" });
    creator.undo();
    expect(q1.locTitle.getJson(), "undo #2: the deleted translation").toEqual({ default: "q1 en", de: "q1 de", fr: "q1 fr" });
    creator.redo();
    creator.redo();
    expect(q1.locTitle.getJson(), "redo").toEqual({ default: "q1 de", fr: "q1 fr" });
  });
  test("undo/redo of a list of strings: dataList", () => {
    const creator = new CreatorTester();
    const dataList = { default: ["a", "b"], de: ["a de", "b de"] };
    creator.JSON = { elements: [{ type: "text", name: "q1", dataList: { ...dataList } }, { type: "text", name: "q2" }] };
    const q1 = getQ1(creator);
    const q2 = <any>creator.survey.getQuestionByName("q2");
    const getList = (question: any): any => question.toJSON().dataList;
    q1.dataList = ["c"];
    q1.locDataList.setLocaleText("de", undefined);
    creator.selectElement(q2);
    const editor = (<any>creator).designerPropertyGrid.survey.getQuestionByName("dataList");
    q2.dataList = ["d"];
    expect(editor.value, "the property grid").toBe("d");
    creator.undo();
    expect(editor.value || "", "the property grid, undo #1").toBe("");
    expect(getList(q2), "undo #1: no list").toBeUndefined();
    creator.undo();
    expect(getList(q1), "undo #2: de").toEqual({ default: ["c"], de: ["a de", "b de"] });
    creator.undo();
    expect(getList(q1), "undo #3: default").toEqual(dataList);
    creator.redo();
    expect(getList(q1), "redo #1").toEqual({ default: ["c"], de: ["a de", "b de"] });
    creator.redo();
    expect(getList(q1), "redo #2").toEqual(["c"]);
    creator.redo();
    expect(getList(q2), "redo #3").toEqual(["d"]);
    q2.dataList = ["D"];
    creator.undo();
    expect(getList(q2), "undo of a letter case change").toEqual(["d"]);
  });
  test("onModified gets the texts in the changed locale, for an edit, its undo and redo", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de" });
    const q1 = getQ1(creator);
    const log: Array<any> = [];
    creator.onModified.add((sender, options) => {
      log.push({ type: options.type, name: options.name, oldValue: options.oldValue, newValue: options.newValue });
    });
    q1.locTitle.setLocaleText("de", "q1 de edited");
    creator.undo();
    creator.redo();
    q1.title = "q1 en edited";
    creator.undo();
    expect(log).toEqual([
      { type: "PROPERTY_CHANGED", name: "title", oldValue: "q1 de", newValue: "q1 de edited" },
      { type: "PROPERTY_CHANGED", name: "title", oldValue: "q1 de edited", newValue: "q1 de" },
      { type: "PROPERTY_CHANGED", name: "title", oldValue: "q1 de", newValue: "q1 de edited" },
      { type: "PROPERTY_CHANGED", name: "title", oldValue: "q1 en", newValue: "q1 en edited" },
      { type: "PROPERTY_CHANGED", name: "title", oldValue: "q1 en edited", newValue: "q1 en" }
    ]);
  });
  test("clearTranslationsOnSourceTextChange: undo of the source text brings the cleared translations back", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de", fr: "q1 fr" }, { clearTranslationsOnSourceTextChange: true });
    const q1 = getQ1(creator);
    q1.title = "q1 en edited";
    expect(q1.locTitle.getJson()).toBe("q1 en edited");
    creator.undo();
    expect(q1.locTitle.getJson(), "undo").toEqual({ default: "q1 en", de: "q1 de", fr: "q1 fr" });
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
    creator.redo();
    expect(q1.locTitle.getJson(), "redo").toBe("q1 en edited");
    creator.undo();
    expect(q1.locTitle.getJson(), "undo after redo").toEqual({ default: "q1 en", de: "q1 de", fr: "q1 fr" });
  });
  test("clearTranslationsOnSourceTextChange: typing still merges into one undo step; undo and redo report each locale", () => {
    const creator = createCreator({ default: "q1 en", de: "q1 de", fr: "q1 fr" }, { clearTranslationsOnSourceTextChange: true });
    const q1 = getQ1(creator);
    let modified = 0;
    creator.onModified.add(() => modified++);
    q1.title = "a";
    q1.title = "ab";
    q1.title = "abc";
    expect(q1.locTitle.getJson()).toBe("abc");
    modified = 0;
    creator.undo();
    expect(q1.locTitle.getJson()).toEqual({ default: "q1 en", de: "q1 de", fr: "q1 fr" });
    expect(creator.undoRedoManager.canUndo()).toBeFalsy();
    expect(modified, "undo: the source text, de and fr").toBe(3);
    creator.redo();
    expect(q1.locTitle.getJson()).toBe("abc");
    expect(modified, "undo + redo").toBe(6);
  });
  test("clearTranslationsOnSourceTextChange: undo of a name change brings the cleared title translations back", () => {
    const creator = createCreator({ de: "q1 de" }, { clearTranslationsOnSourceTextChange: true });
    const q1 = getQ1(creator);
    q1.name = "q1_new";
    expect(q1.locTitle.getLocaleText("de")).toBeFalsy();
    creator.undo();
    expect(q1.name).toBe("q1");
    expect(q1.locTitle.getJson()).toEqual({ de: "q1 de" });
  });
  test("an edit does not merge into an older change of the same property past the last one", () => {
    const creator = createCreator("a");
    const q1 = getQ1(creator);
    creator.startUndoRedoTransaction("t1");
    q1.title = "b";
    q1.title = "c";
    creator.stopUndoRedoTransaction();
    q1.title = "b";
    creator.undo();
    expect(q1.title, "undo #1").toBe("c");
    creator.undo();
    expect(q1.title, "undo #2").toBe("a");
    creator.redo();
    creator.redo();
    expect(q1.title, "redo").toBe("b");
  });
  test("a transaction that starts with a move and has other changes reports all of them", () => {
    const creator = new CreatorTester();
    creator.JSON = { elements: [{ type: "text", name: "q1" }, { type: "text", name: "q2" }, { type: "text", name: "q3" }] };
    const page = creator.survey.pages[0];
    const q1 = creator.survey.getQuestionByName("q1");
    const log: Array<string> = [];
    creator.onModified.add((sender, options) => {
      log.push(options.type + ":" + (options.name || options.arrayName));
    });
    creator.startUndoRedoTransaction("move and edit");
    page.elements.splice(0, 1);
    page.elements.splice(1, 0, q1);
    q1.title = "q1 title";
    creator.stopUndoRedoTransaction();
    expect(page.elements.map(el => el.name)).toEqual(["q2", "q1", "q3"]);
    expect(log).toContain("PROPERTY_CHANGED:title");
  });
  test("a change made while a transaction is reported reaches onModified: the empty last page is deleted", () => {
    const creator = new CreatorTester();
    creator.JSON = { pages: [
      { name: "page1", elements: [{ type: "text", name: "q1" }] },
      { name: "page2", elements: [{ type: "text", name: "q2" }] }
    ] };
    const log: Array<string> = [];
    creator.onModified.add((sender, options) => {
      log.push(options.type + ":" + options.name);
    });
    creator.deleteElement(creator.survey.getQuestionByName("q2"));
    expect(creator.survey.pageCount).toBe(1);
    expect(log).toContain("PROPERTY_CHANGED:pages");
    creator.undo();
    expect(creator.survey.pageCount, "one undo step").toBe(2);
    expect(creator.survey.getQuestionByName("q2")).toBeTruthy();
  });
});

describe("Undo and Redo in the Translations tab, #8306", () => {
  const json = { title: { default: "Survey en", de: "Survey de" }, elements: [{ type: "text", name: "q1", title: { default: "q1 en", de: "q1 de" } }] };
  const createCreator = (options: any = {}): CreatorTester => {
    const creator = new CreatorTester(Object.assign({ showTranslationTab: true, showThemeTab: false, showLogicTab: true, showJSONEditorTab: true }, options));
    creator.JSON = JSON.parse(JSON.stringify(json));
    return creator;
  };
  const isVisible = (creator: CreatorTester, id: string): boolean => creator.toolbar.getActionById(id).isVisible;
  // The Theme tab shows its own pair only: see the toolbar order test in tests/tabs/theme-tab-plugin.tests.ts
  test("action-undo / action-redo are visible in the Designer and Translations tabs only", () => {
    const creator = createCreator();
    ["designer", "translation", "preview", "logic", "json"].forEach(tab => {
      creator.activeTab = tab;
      const expected = tab === "designer" || tab === "translation";
      expect(isVisible(creator, "action-undo"), tab + ": action-undo").toBe(expected);
      expect(isVisible(creator, "action-redo"), tab + ": action-redo").toBe(expected);
    });
  });
  test("Ctrl+Z / Ctrl+Y and Cmd+Z / Cmd+Y undo and redo in the Translations tab, not in a text input", () => {
    const creator = createCreator();
    creator.activeTab = "translation";
    creator.survey.title = "Survey edited";
    const key = (keyCode: number, tagName: string = "div", meta: boolean = false): void => {
      creator["onKeyDownHandler"](<any>{ keyCode: keyCode, ctrlKey: !meta, metaKey: meta, target: { tagName: tagName } });
    };
    key(90, "input");
    key(90, "textarea");
    expect(creator.survey.title, "a text input keeps Ctrl+Z").toBe("Survey edited");
    key(90);
    expect(creator.survey.title, "Ctrl+Z").toBe("Survey en");
    key(89, "input");
    expect(creator.survey.title, "a text input keeps Ctrl+Y").toBe("Survey en");
    key(89);
    expect(creator.survey.title, "Ctrl+Y").toBe("Survey edited");
    key(90, "div", true);
    expect(creator.survey.title, "Cmd+Z").toBe("Survey en");
    key(89, "div", true);
    expect(creator.survey.title, "Cmd+Y").toBe("Survey edited");
  });
  test("the shortcuts still undo in the Designer tab and do nothing in the Logic and Preview tabs", () => {
    const creator = createCreator();
    creator.survey.title = "Survey edited";
    ["logic", "preview"].forEach(tab => {
      creator.activeTab = tab;
      creator["onKeyDownHandler"](<any>{ keyCode: 90, ctrlKey: true, target: { tagName: "div" } });
      expect(creator.survey.title, tab).toBe("Survey edited");
    });
    creator.activeTab = "designer";
    creator["onKeyDownHandler"](<any>{ keyCode: 90, ctrlKey: true, target: { tagName: "div" } });
    expect(creator.survey.title).toBe("Survey en");
  });
  test("mobile view: the footer shows Undo and Redo once in the Translations tab, without a leading separator", () => {
    const creator = createCreator({ showPreviewTab: false });
    creator.isMobileView = true;
    creator.footerToolbar.flushUpdates();
    expect(creator.footerToolbar.visibleActions.map(a => a.id)).toEqual(["svd-designer", "svd-preview", "action-undo", "action-redo", "svd-settings"]);
    expect(creator.footerToolbar.getActionById("action-undo").needSeparator, "designer").toBeTruthy();
    creator.activeTab = "translation";
    creator.footerToolbar.flushUpdates();
    expect(creator.footerToolbar.visibleActions.map(a => a.id)).toEqual(["action-undo", "action-redo"]);
    expect(creator.footerToolbar.getActionById("action-undo").needSeparator, "translation").toBeFalsy();
    creator.activeTab = "logic";
    creator.footerToolbar.flushUpdates();
    expect(creator.footerToolbar.visibleActions.map(a => a.id)).toEqual([]);
  });
  test("read-only Creator: the Translations tab shows Undo and Redo as the Designer does", () => {
    const creator = createCreator({ readOnly: true });
    // A change made by code: the Designer keeps Undo visible and enabled in a read-only Creator
    creator.survey.title = "Survey edited";
    const state = (): string => ["action-undo", "action-redo"].map(id => {
      const action = creator.toolbar.getActionById(id);
      return id + ":" + action.isVisible + ":" + action.enabled;
    }).join(",");
    const designerState = state();
    expect(designerState).toBe("action-undo:true:true,action-redo:true:false");
    creator.activeTab = "translation";
    expect(state()).toBe(designerState);
  });
});
