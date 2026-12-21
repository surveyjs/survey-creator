import {
  ElementFactory,
  Serializer,
  ComponentCollection,
  QuestionCheckboxModel,
  QuestionTextModel,
  QuestionDropdownModel,
  CustomWidgetCollection,
  Question,
  QuestionButtonGroupModel,
  DragOrClickHelper,
  settings as surveySettings
} from "survey-core";
import { QuestionLinkValueModel } from "../src/components/link-value";
import { settings } from "../src/creator-settings";
import { IQuestionToolboxItem, QuestionToolbox, QuestionToolboxItem } from "../src/toolbox";
import { CreatorTester } from "./creator-tester";
import { ToolboxToolViewModel } from "../src/components/toolbox/toolbox-tool";
import { editorLocalization } from "../src/editorLocalization";
export * from "../src/localization/english";
export * from "../src/localization/german";

test("toolbox support options", (): any => {
  var allTypes = ElementFactory.Instance.getAllToolboxTypes();
  var toolbox = new QuestionToolbox();
  expect(toolbox.items).toHaveLength(allTypes.length);
  expect(toolbox.items[0].name).toEqual(toolbox.orderedQuestions[0]);
  expect(toolbox.items[0].json["type"]).toEqual(toolbox.orderedQuestions[0]);
  expect(toolbox.getItemByName("buttongroup")).toBeFalsy();
  var toolbox = new QuestionToolbox(["text", "dropdown", "unknown"]);
  expect(toolbox.items).toHaveLength(2);
});

test("toolbox reorder items", (): any => {
  var toolbox = new QuestionToolbox(["radiogroup", "dropdown"]);
  expect(toolbox.items[0].name).toEqual("radiogroup");
  expect(toolbox.items[1].name).toEqual("dropdown");
  toolbox.orderedQuestions = ["dropdown", "radiogroup"];
  expect(toolbox.items[0].name).toEqual("dropdown");
  expect(toolbox.items[1].name).toEqual("radiogroup");

  toolbox.addItem(<any>{ name: "countries" });
  expect(toolbox.items[0].name).toEqual("dropdown");
  expect(toolbox.items[1].name).toEqual("radiogroup");
  expect(toolbox.items[2].name).toEqual("countries");
  expect(toolbox.items[2].title).toEqual("countries");
  expect(toolbox.items[2].getTooltip()).toEqual("countries");
  toolbox.orderedQuestions = ["dropdown", "countries", "radiogroup"];
  expect(toolbox.items[0].name).toEqual("dropdown");
  expect(toolbox.items[1].name).toEqual("countries");
  expect(toolbox.items[2].name).toEqual("radiogroup");
});

test("toolbox addItem with index", (): any => {
  var toolbox = new QuestionToolbox(["radiogroup", "dropdown"]);
  expect(toolbox.items[0].name).toEqual("radiogroup");
  expect(toolbox.items[1].name).toEqual("dropdown");

  toolbox.addItem(<any>{ name: "countries" }, 0);
  expect(toolbox.items[0].name).toEqual("countries");
});
test("toolbox addItems and clear old, #5067", (): any => {
  const toolbox = new QuestionToolbox();
  expect(toolbox.items.length > 10).toBeTruthy();
  toolbox.addItems([{
    name: "custom-item",
    isCopied: true,
    iconName: "icon-default",
    title: "Custom Type",
    category: "Custom",
    className: "svc-toolbox__custom-item",
    json: { type: "text" }
  }], true);
  expect(toolbox.items).toHaveLength(1);
  expect(toolbox.items[0].name).toEqual("custom-item");
  expect(toolbox.items[0].id).toEqual("custom-item");
});

test("toolbox several categories", (): any => {
  var toolbox = new QuestionToolbox(["text", "dropdown"]);
  toolbox.showCategoryTitles = true;
  expect(toolbox.hasCategories).toBeFalsy();
  toolbox.addItem(<any>{ name: "countries", category: "additional" });
  expect(toolbox.hasCategories).toBeTruthy();
  expect(toolbox.activeCategory).toEqual(toolbox.categories[0].name);
  expect(toolbox.categories[0].items).toHaveLength(2);
  expect(toolbox.categories[1].items).toHaveLength(1);
  expect(toolbox.categories[1].name).toEqual("additional");
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.categories[1].collapsed).toBeTruthy();
  toolbox.activeCategory = "additional";
  expect(toolbox.categories[0].collapsed).toBeTruthy();
  expect(toolbox.categories[1].collapsed).toBeFalsy();
});

test("toolbox clear categories", (): any => {
  var toolbox = new QuestionToolbox(["text", "dropdown"]);
  expect(toolbox.hasCategories).toBeFalsy();
  toolbox.changeCategories([{ name: "text", category: "test" }]);
  expect(toolbox.hasCategories).toBeTruthy();
  toolbox.removeCategories();
  expect(toolbox.hasCategories).toBeFalsy();
});

test("toolbox keepAllCategoriesExpanded", (): any => {
  var toolbox = new QuestionToolbox(["text", "dropdown"], undefined, true);
  expect(toolbox.keepAllCategoriesExpanded).toBeTruthy();
  toolbox.showCategoryTitles = true;
  expect(toolbox.keepAllCategoriesExpanded).toBeFalsy();
  toolbox.keepAllCategoriesExpanded = true;
  expect(toolbox.keepAllCategoriesExpanded).toBeTruthy();
  toolbox.showCategoryTitles = false;
  expect(toolbox.keepAllCategoriesExpanded).toBeTruthy();
});

test("toolbox check categories separators", (): any => {
  var toolbox = new QuestionToolbox(["text", "dropdown", "radiogroup"]);
  expect(toolbox.hasCategories).toBeFalsy();
  toolbox.changeCategories([{ name: "text", category: "one" }, { name: "dropdown", category: "two" }]);
  expect(toolbox.hasCategories).toBeTruthy();
  expect(toolbox.actions.filter(a => a.needSeparator).length).toEqual(2);
  toolbox.removeCategories();
  expect(toolbox.hasCategories).toBeFalsy();
  expect(toolbox.actions.filter(a => a.needSeparator).length).toEqual(0);
});

test("toolbox default categories calculator", (): any => {
  var toolbox = new QuestionToolbox([
    "radiogroup",
    "dropdown",
    "matrix"
  ]);
  expect(toolbox["getDefaultQuestionCategories"]()).toEqual({
    "radiogroup": "choice",
    "dropdown": "choice",
    "matrix": "matrix"
  });
});

test("toolbox default categories actions separator", (): any => {
  var toolbox = new QuestionToolbox([
    "radiogroup",
    "dropdown",
    "matrix",
    "matrixdropdown"
  ]);
  toolbox.changeCategories([
    { name: "radiogroup", category: "simple" },
    { name: "dropdown", category: "simple" },
    { name: "matrix", category: "matrix" },
    { name: "matrixdropdown", category: "matrix" }
  ]);
  var needSeparator = toolbox.actions.map(a => [a.name, !!a.needSeparator]);
  expect(needSeparator).toEqual([["radiogroup", false], ["dropdown", false], ["matrix", true], ["matrixdropdown", false]]);
});

test("toolbox default categories", (): any => {
  var toolbox = new QuestionToolbox(undefined, undefined, true);
  const defaultCategories = QuestionToolbox.defaultCategories;
  const categoryNames = Object.keys(defaultCategories);
  categoryNames.forEach((name) => {
    const category = toolbox.categories.filter(item => item.name === name)[0];
    expect(category, name).toBeTruthy();
    expect(category.items.length).toBe(defaultCategories[name].filter(t => ElementFactory.Instance.getAllToolboxTypes().indexOf(t) > -1).length);
  });
  const listed = new Set<string>();
  categoryNames.forEach(name => defaultCategories[name].forEach(questionType => listed.add(questionType)));
  toolbox.categories.forEach(category => {
    if (categoryNames.indexOf(category.name) !== -1) return;
    category.items.forEach(item => expect(listed.has(item.name), item.name).toBeFalsy());
  });
});

test("qrcode is hidden by default and goes to the misc category, before filter, when shown in toolbox", (): any => {
  if (ElementFactory.Instance.getAllTypes().indexOf("qrcode") < 0) return;
  expect(new QuestionToolbox(undefined, undefined, true).getItemByName("qrcode")).toBeFalsy();

  const createQrCode = (name: string): any => {
    const q = Serializer.createClass("qrcode");
    q.name = name;
    return q;
  };
  ElementFactory.Instance.registerElement("qrcode", createQrCode, true);
  try {
    const toolbox = new QuestionToolbox(undefined, undefined, true);
    const misc = toolbox.categories.filter(c => c.name === "misc")[0];
    expect(misc.items.map(item => item.id)).toEqual(["html", "expression", "image", "qrcode", "signaturepad", "filter"]);
    const item = toolbox.getItemByName("qrcode");
    expect(item.title).toBe("QR Code");
    expect(item.iconName).toBe("icon-qrcode");
    expect(item.json.text).toBe("https://surveyjs.io");
  } finally {
    ElementFactory.Instance.registerElement("qrcode", createQrCode, false);
  }
});

test("filter is the last item of the misc category", (): any => {
  const toolbox = new QuestionToolbox(undefined, undefined, true);
  const misc = toolbox.categories.filter(c => c.name === "misc")[0];
  expect(misc.items[misc.items.length - 1].id, "#1").toBe("filter");
  expect(misc.items[misc.items.length - 1].iconName, "#2").toBe("icon-filter");
  const defaultCategoryNames = Object.keys(QuestionToolbox.defaultCategories);
  const extraCategories = toolbox.categories.filter(category => defaultCategoryNames.indexOf(category.name) < 0);
  expect(extraCategories.length, "#3: no extra category").toBeLessThanOrEqual(1);
  expect(misc.items[misc.items.length - 1].title, "#4").toBe("Filter");
});

test("toolbox change categories", (): any => {
  var toolbox = new QuestionToolbox([
    "text",
    "dropdown",
    "checkbox",
    "radiogroup",
    "comment",
    "matrix"
  ]);
  expect(toolbox.categories).toHaveLength(1);
  toolbox.changeCategories([
    { name: "comment", category: "comment" },
    { name: "matrix", category: "matrix" }
  ]);
  expect(toolbox.categories).toHaveLength(3);
  toolbox.changeCategory("radiogroup", "radio");
  expect(toolbox.categories).toHaveLength(4);
});

test("toolbox showCategoryTitles should not be set on first category change", (): any => {
  var toolbox = new QuestionToolbox([], undefined, true);
  expect(toolbox.showCategoryTitles).toBeFalsy();

  toolbox.changeCategories([]);
  expect(toolbox.showCategoryTitles).toBeFalsy();
});

test("toolbox showCategoryTitles not change if add item", (): any => {
  var toolbox = new QuestionToolbox([], undefined, true);
  expect(toolbox.showCategoryTitles).toBeFalsy();

  toolbox.addItem(<any>{ name: "countries" });
  expect(toolbox.showCategoryTitles).toBeFalsy();
});

test("toolbox load custom/composite questions", (): any => {
  ComponentCollection.Instance.add({
    name: "newquestion",
    questionJSON: {
      type: "dropdown",
      choices: [1, 2, 3, 4, 5]
    }
  });
  ComponentCollection.Instance.add({
    name: "customerinfo",
    elementsJSON: [
      { type: "text", name: "firstName" },
      { type: "text", name: "lastName" }
    ]
  });

  var toolbox = new QuestionToolbox(["text", "dropdown", "checkbox"]);
  expect(toolbox.categories).toHaveLength(1);
  expect(toolbox.items).toHaveLength(3 + 2);
  ComponentCollection.Instance.clear();
});

test("toolbox categories + allowExpandMultipleCategories property", (): any => {
  var toolbox = new QuestionToolbox([
    "radiogroup",
    "checkbox",
    "dropdown",
    "text",
    "comment",
    "matrix"
  ]);
  toolbox.showCategoryTitles = true;
  toolbox.changeCategories([
    { name: "comment", category: "comment" },
    { name: "matrix", category: "matrix" }
  ]);
  expect(toolbox.activeCategory).toEqual("general");
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  toolbox.allowExpandMultipleCategories = true;
  expect(toolbox.categories[0].collapsed).toBeTruthy();
  expect(toolbox.activeCategory).toEqual("");
  toolbox.changeCategory("dropdown", "comment");
  expect(toolbox.activeCategory).toEqual("");
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.categories[1].name).toEqual("comment");
  toolbox.expandCategory("comment");
  expect(toolbox.categories[1].collapsed).toBeFalsy();
  toolbox.collapseCategory("comment");
  expect(toolbox.categories[1].collapsed).toBeTruthy();
  toolbox.expandAllCategories();
  expect(toolbox.categories[2].collapsed).toBeFalsy();
  toolbox.collapseAllCategories();
  expect(toolbox.categories[0].collapsed).toBeTruthy();
});

test("toolbox allowExpandMultipleCategories + categories property", (): any => {
  var toolbox = new QuestionToolbox([
    "radiogroup",
    "checkbox",
    "dropdown",
    "text",
    "comment",
    "matrix"
  ]);
  toolbox.changeCategories([
    { name: "comment", category: "comment" },
    { name: "matrix", category: "matrix" }
  ]);
  toolbox.allowExpandMultipleCategories = true;
  expect(toolbox.categories[0].collapsed).toBeTruthy();
});

test("toolbox categories + keepAllCategoriesExpanded property", (): any => {
  var toolbox = new QuestionToolbox([
    "text",
    "dropdown",
    "checkbox",
    "radiogroup",
    "comment",
    "matrix"
  ]);
  toolbox.showCategoryTitles = true;
  toolbox.changeCategories([
    { name: "comment", category: "comment" },
    { name: "matrix", category: "matrix" }
  ]);
  expect(toolbox.activeCategory).toEqual("general");
  expect(toolbox.canCollapseCategories).toBeTruthy();
  toolbox.keepAllCategoriesExpanded = true;
  expect(toolbox.activeCategory).toBeFalsy();
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.categories[2].collapsed).toBeFalsy();
  toolbox.expandCategory(toolbox.categories[0].name);
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.activeCategory).toBeFalsy();
  expect(toolbox.canCollapseCategories).toBeFalsy();
});

test("toolbox categories + keepAllCategoriesExpanded property + remove item, Bug#1165", (): any => {
  var toolbox = new QuestionToolbox([
    "text",
    "dropdown",
    "checkbox",
    "radiogroup",
    "comment",
    "matrix"
  ]);
  toolbox.changeCategories([
    { name: "comment", category: "second" },
    { name: "matrix", category: "second" }
  ]);
  toolbox.keepAllCategoriesExpanded = true;
  expect(toolbox.activeCategory).toBeFalsy();
  expect(toolbox.categories[1].items).toHaveLength(2);
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.categories[1].collapsed).toBeFalsy();
  toolbox.removeItem("comment");
  expect(toolbox.categories[1].items).toHaveLength(1);
  expect(toolbox.categories[0].collapsed).toBeFalsy();
  expect(toolbox.categories[1].collapsed).toBeFalsy();
});
test("toolbox categories defineCategories, #2", (): any => {
  var toolbox = new QuestionToolbox([
    "text",
    "dropdown",
    "checkbox",
    "radiogroup",
    "comment",
    "matrix",
    "rating"
  ]);
  toolbox.defineCategories([
    { category: "select", items: [{ name: "dropdown", title: "New Dropdown" }, "checkbox", "radiogroup"] },
    { category: "text", items: ["text", "comment"] }
  ]);
  expect(toolbox.categories).toHaveLength(2);
  expect(toolbox.categories[0].name).toBe("select");
  expect(toolbox.categories[1].name).toBe("text");
  let items = toolbox.categories[0].items;
  expect(items).toHaveLength(3);
  expect(items[0].name).toBe("dropdown");
  expect(items[0].title).toBe("New Dropdown");
  expect(items[1].name).toBe("checkbox");
  expect(items[2].name).toBe("radiogroup");
  items = toolbox.categories[1].items;
  expect(items).toHaveLength(2);
  expect(items[0].name).toBe("text");
  expect(items[1].name).toBe("comment");

  toolbox.defineCategories([
    { category: "text", title: "Single text item", items: [{ name: "text" }, "comment"] },
    { category: "select", items: ["dropdown", "checkbox", "radiogroup"] },
  ], true);
  expect(toolbox.categories).toHaveLength(3);
  expect(toolbox.categories[0].name).toBe("text");
  expect(toolbox.categories[0].title).toBe("Single text item");
  expect(toolbox.categories[1].name).toBe("select");
  expect(toolbox.categories[2].name).toBe("misc");
  items = toolbox.categories[0].items;
  expect(items).toHaveLength(2);
  expect(items[0].name).toBe("text");
  expect(items[1].name).toBe("comment");
  items = toolbox.categories[1].items;
  expect(items).toHaveLength(3);
  expect(items[0].name).toBe("dropdown");
  expect(items[1].name).toBe("checkbox");
  expect(items[2].name).toBe("radiogroup");
  items = toolbox.categories[2].items;
  expect(items).toHaveLength(2);
  expect(items[0].name).toBe("rating");
  expect(items[1].name).toBe("matrix");
});
test("toolbox category without a title and without a translation shows its name", (): any => {
  const toolbox = new QuestionToolbox(["text", "matrix", "matrixdropdown", "panel"]);
  toolbox.defineCategories([
    { category: "general", items: ["text"] },
    { category: "Matrix", items: ["matrix", "matrixdropdown"] },
    { category: "matrix-custom", items: ["panel"] }
  ]);
  expect(toolbox.categories).toHaveLength(3);
  expect(toolbox.categories[0].title).toBe("General");
  expect(toolbox.categories[1].title).toBe("Matrix");
  expect(toolbox.categories[2].title).toBe("matrix-custom");
  toolbox.categories[2].title = "Custom matrices";
  expect(toolbox.categories[2].title).toBe("Custom matrices");
});

test("toolbox copied questions", (): any => {
  var toolbox = new QuestionToolbox(["text", "dropdown"]);
  expect(toolbox.copiedItems).toHaveLength(0);
  toolbox.addCopiedItem(new QuestionCheckboxModel("q1"));
  expect(toolbox.copiedItems).toHaveLength(1);
  expect(toolbox.copiedItems[0].name).toEqual("q1");
  expect(toolbox.copiedItems[0].title).toEqual("q1");
  toolbox.addCopiedItem(new QuestionCheckboxModel("q1"));
  expect(toolbox.copiedItems).toHaveLength(1);
  toolbox.addCopiedItem(new QuestionCheckboxModel("q2"));
  toolbox.addCopiedItem(new QuestionCheckboxModel("q3"));
  expect(toolbox.copiedItems).toHaveLength(3);
  expect(toolbox.items).toHaveLength(5);
  //add the 4-th item
  toolbox.addCopiedItem(new QuestionCheckboxModel("q4"));
  expect(toolbox.copiedItems).toHaveLength(3);
  expect(toolbox.items).toHaveLength(5);
  toolbox.clearCopiedItems();
  expect(toolbox.copiedItems).toHaveLength(0);
  expect(toolbox.items).toHaveLength(2);
});
test("Save/Load all toolbox items", (): any => {
  var allTypes = ElementFactory.Instance.getAllToolboxTypes();
  var toolbox1 = new QuestionToolbox();
  expect(toolbox1.items).toHaveLength(allTypes.length);
  var toolbox2 = new QuestionToolbox(["text", "dropdown"]);
  toolbox1.jsonText = toolbox2.jsonText;
  expect(toolbox1.items).toHaveLength(2);
});
test("Save/Load copied toolbox items", (): any => {
  var toolbox1 = new QuestionToolbox();
  toolbox1.addCopiedItem(new QuestionCheckboxModel("q1"));
  toolbox1.addCopiedItem(new QuestionTextModel("q2"));
  var toolbox2 = new QuestionToolbox();
  toolbox2.addCopiedItem(new QuestionDropdownModel("q3"));
  expect(toolbox1.copiedItems).toHaveLength(2);
  toolbox1.copiedJsonText = toolbox2.copiedJsonText;
  expect(toolbox1.copiedItems).toHaveLength(1);
  expect(toolbox1.copiedItems[0].name).toEqual("q3");
});
test("Do not register linkvalue and buttongroup", (): any => {
  new QuestionLinkValueModel("q1");
  new QuestionButtonGroupModel("q2");
  var toolbox = new QuestionToolbox();
  expect(toolbox.getItemByName("text")).toBeTruthy();
  expect(toolbox.getItemByName("buttongroup")).toBeFalsy();
  expect(toolbox.getItemByName("linkvalue")).toBeFalsy();
});

test("Add customWidgets into toolbox", (): any => {
  CustomWidgetCollection.Instance.clear();
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "first",
      iconName: "firsticon",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return question.name == "question2";
      }
    },
    "customtype"
  );
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "second",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return (<Question>question).getType() == "checkbox";
      }
    },
    "customtype"
  );
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "third",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return (<Question>question).getType() == "checkbox";
      },
      showInToolbox: false
    },
    "customtype"
  );
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "third",
      widgetIsLoaded: () => {
        return false;
      },
      isFit: (question: Question) => {
        return (<Question>question).getType() == "checkbox";
      }
    },
    "customtype"
  );
  ComponentCollection.Instance.add({
    name: "comp1",
    questionJSON: { type: "dropdown", choices: [1, 2, 3, 4, 5] }
  });
  ComponentCollection.Instance.add({
    name: "comp2",
    showInToolbox: false,
    questionJSON: { type: "dropdown", choices: [1, 2, 3, 4, 5] }
  });
  var toolbox = new QuestionToolbox(["radiogroup", "dropdown"]);
  expect(toolbox.items).toHaveLength(5);
  expect(toolbox.items[0].name).toEqual("radiogroup");
  expect(toolbox.items[1].name).toEqual("dropdown");
  expect(toolbox.items[2].name).toEqual("first");
  expect(toolbox.items[2].className).toEqual("svc-toolbox__item svc-toolbox__item--has-icon svc-toolbox__item--firsticon");
  expect(toolbox.items[3].name).toEqual("second");
  expect(toolbox.items[4].name).toEqual("comp1");
  CustomWidgetCollection.Instance.clear();
  ComponentCollection.Instance.clear();
});

test("Add customWidgets into toolbox that registered in ElementFactor.registerCustomQuestion", (): any => {
  var toolbox = new QuestionToolbox();
  const origionalItemCount = toolbox.items.length;
  const cType = "xnewcustomwidget";
  CustomWidgetCollection.Instance.clear();
  CustomWidgetCollection.Instance.addCustomWidget({
    name: cType,
    isFit: (question) => {
      return question.getType() == cType;
    },
  });
  if (!Serializer.findClass(cType)) {
    Serializer.addClass(cType, [], undefined, "text");
    ElementFactory.Instance.registerCustomQuestion(cType);
  }
  toolbox = new QuestionToolbox();
  expect(toolbox.items).toHaveLength(origionalItemCount + 1);
  expect(toolbox.items[origionalItemCount].name).toBe(cType);
  Serializer.removeClass(cType);
  ElementFactory.Instance.unregisterElement(cType);
  CustomWidgetCollection.Instance.clear();
});
test("Do not add customWidgets into toolbox that registered in ElementFactor.registerCustomQuestion, showInToolbox=false", (): any => {
  var toolbox = new QuestionToolbox();
  const origionalItemCount = toolbox.items.length;
  const cType = "xnewcustomwidget";
  CustomWidgetCollection.Instance.clear();
  CustomWidgetCollection.Instance.addCustomWidget({
    name: cType,
    isFit: (question) => {
      return question.getType() == cType;
    },
    showInToolbox: false
  });
  if (!Serializer.findClass(cType)) {
    Serializer.addClass(cType, [], undefined, "text");
    ElementFactory.Instance.registerCustomQuestion(cType);
  }
  toolbox = new QuestionToolbox();
  expect(toolbox.items).toHaveLength(origionalItemCount);
  Serializer.removeClass(cType);
  ElementFactory.Instance.unregisterElement(cType);
  CustomWidgetCollection.Instance.clear();
});

test("Creator layout: toolbox location", (): any => {
  const creator = new CreatorTester();
  expect(creator.toolboxLocation).toEqual("left");
  expect(creator.toolbox.isCompact).toEqual(false);
  expect(creator.showSidebar).toEqual(true);
  expect((<any>creator.toolbox).dotsItem.popupModel.horizontalPosition).toEqual("right");

  creator.toolboxLocation = "right";
  expect(creator.toolbox.isCompact).toEqual(true);
  expect((<any>creator.toolbox).dotsItem.popupModel.horizontalPosition).toEqual("left");

  creator.showSidebar = false;
  expect(creator.toolbox.isCompact).toEqual(false);
});

test("Toolbox forceCompact property", (): any => {
  const creator = new CreatorTester();
  expect(creator.toolbox.forceCompact).toEqual(undefined);
  expect(creator.toolbox.isCompact).toEqual(false);

  creator.toolbox.forceCompact = true;
  creator.updateToolboxIsCompact(false);
  expect(creator.toolbox.isCompact).toEqual(true);

  creator.toolbox.forceCompact = false;
  creator.updateToolboxIsCompact(true);
  expect(creator.toolbox.isCompact).toEqual(false);
});

test("Sidebar toolbox stays full when forceCompact or a narrow width would compact the rail, Bug#7551", (): any => {
  const creator = new CreatorTester();
  creator.toolboxLocation = "sidebar";
  creator.toolbox.forceCompact = true;
  creator.updateToolboxIsCompact(true);
  expect(creator.toolbox.isCompact).toEqual(false);

  creator.toolbox.forceCompact = undefined;
  creator.updateToolboxIsCompact(true);
  expect(creator.toolbox.isCompact).toEqual(false);

  creator.toolboxLocation = "left";
  creator.toolbox.forceCompact = true;
  creator.updateToolboxIsCompact(false);
  expect(creator.toolbox.isCompact).toEqual(true);

  creator.toolboxLocation = "sidebar";
  expect(creator.toolbox.isCompact).toEqual(false);
});

test("the toolbox gets compact after the sidebar was collapsed/expanded ", (): any => {
  const creator = new CreatorTester();
  expect(creator.toolbox.isCompact).toEqual(false);
  expect(creator.showSidebar).toEqual(true);

  creator.showSidebar = false;
  expect(creator.toolbox.isCompact).toEqual(false);

  creator.showSidebar = true;
  expect(creator.toolbox.isCompact).toEqual(false);
});
test("Set default toolbox JSON by question", (): any => {
  settings.toolbox.defaultJSON["radiogroup"] = { choices: [1, 2, 3, 4, 5] };
  const oldImageLink = settings.toolbox.defaultJSON.image.imageLink;
  settings.toolbox.defaultJSON.image.imageLink = "testLink";
  const creator = new CreatorTester();
  expect(creator.toolbox.getItemByName("radiogroup").json["choices"]).toHaveLength(5);
  expect(creator.toolbox.getItemByName("image").json["imageLink"]).toEqual("testLink");
  settings.toolbox.defaultJSON.image.imageLink = oldImageLink;
  delete settings.toolbox.defaultJSON["radiogroup"];
});
test("default toolbox JSON by question and converter", (): any => {
  settings.toolbox.defaultJSON["radiogroup"] = { choices: [1, 2, 3, 4, 5] };
  const creator = new CreatorTester();
  const json: any = creator.toolbox.getItemByName("radiogroup").json;
  creator.clickToolboxItem(json);
  expect(creator.selectedElementName).toEqual("question1");
  let question = <Question>creator.selectedElement;
  expect(question.getType()).toEqual("radiogroup");
  expect(question.toJSON()["choices"]).toHaveLength(5);
  creator.convertCurrentQuestion("text");
  question = <Question>creator.selectedElement;
  expect(question.getType()).toEqual("text");
  creator.selectElement(question);
  creator.convertCurrentQuestion("radiogroup");
  question = <Question>creator.selectedElement;
  expect(question.getType()).toEqual("radiogroup");
  expect(question.toJSON()["choices"]).toHaveLength(5);
  delete settings.toolbox.defaultJSON["radiogroup"];
});
test("default toolbox JSON for matrices, Bug#7394", (): any => {
  const oldJSON = settings.toolbox.defaultJSON["matrixdynamic"];
  settings.toolbox.defaultJSON["matrixdynamic"] = { cellType: "text", columns: [{ name: "col1" }] };
  const creator = new CreatorTester();
  const json: any = creator.toolbox.getItemByName("matrixdynamic").json;
  creator.clickToolboxItem(json);
  expect(creator.selectedElementName).toEqual("question1");
  let question = <Question>creator.selectedElement;
  expect(question.getType()).toEqual("matrixdynamic");
  expect(question.toJSON()).toStrictEqual({
    name: "question1",
    cellType: "text",
    columns: [{ name: "col1" }]
  });
  settings.toolbox.defaultJSON["matrixdynamic"] = oldJSON;
});
test("default toolbox JSON for matrices", (): any => {
  const creator = new CreatorTester();
  expect(creator.toolbox.getItemByName("matrix").json).toStrictEqual({
    type: "matrix",
    columns: [
      { value: "column1", text: "Column 1" },
      { value: "column2", text: "Column 2" },
      { value: "column3", text: "Column 3" }
    ],
    rows: [
      { value: "row1", text: "Row 1" },
      { value: "row2", text: "Row 2" }
    ]
  });
  expect(creator.toolbox.getItemByName("matrixdropdown").json).toStrictEqual({
    type: "matrixdropdown",
    columns: [
      { name: "column1", title: "Column 1" },
      { name: "column2", title: "Column 2" },
      { name: "column3", title: "Column 3" }
    ],
    rows: [
      { value: "row1", text: "Row 1" },
      { value: "row2", text: "Row 2" }
    ],
    choices: [1, 2, 3, 4, 5]
  });
  expect(creator.toolbox.getItemByName("matrixdynamic").json).toStrictEqual({
    type: "matrixdynamic",
    columns: [
      { name: "column1", title: "Column 1" },
      { name: "column2", title: "Column 2" },
      { name: "column3", title: "Column 3" }
    ],
    choices: [1, 2, 3, 4, 5]
  });
  creator.clickToolboxItem(creator.toolbox.getItemByName("matrixdynamic").json);
  const question = <Question>creator.selectedElement;
  expect(question.getType()).toEqual("matrixdynamic");
  expect(question.toJSON()["columns"]).toHaveLength(3);
});
test("localizable default toolbox JSON, choices", (): any => {
  const creator = new CreatorTester();
  const getChoices = (): any => creator.toolbox.getItemByName("dropdown").json["choices"];
  expect(getChoices()).toStrictEqual([
    { value: "item1", text: "Item 1" },
    { value: "item2", text: "Item 2" },
    { value: "item3", text: "Item 3" }
  ]);
  creator.locale = "de";
  expect(getChoices()).toStrictEqual([
    { value: "item1", text: "Artikel 1" },
    { value: "item2", text: "Artikel 2" },
    { value: "item3", text: "Artikel 3" }
  ]);
  expect(creator.toolbox.getItemByName("matrix").json["rows"]).toStrictEqual([
    { value: "row1", text: "Zeile 1" },
    { value: "row2", text: "Zeile 2" }
  ]);
  expect(creator.toolbox.getItemByName("matrixdynamic").json["columns"][0]).toStrictEqual({ name: "column1", title: "Spalte 1" });
  creator.clickToolboxItem(creator.toolbox.getItemByName("dropdown").json);
  const question = <Question>creator.selectedElement;
  expect(question.toJSON()["choices"][0]).toStrictEqual({ value: "item1", text: "Artikel 1" });

  creator.locale = "";
  expect(getChoices()[0]).toStrictEqual({ value: "item1", text: "Item 1" });
});
test("localizable default toolbox JSON, take JSON from the locale dictionary", (): any => {
  const creator = new CreatorTester();
  const oldDeStrings = editorLocalization.locales["de"];
  editorLocalization.locales["de"] = {
    defaultJson: {
      choices: [{ value: "item1", text: "Erste" }, { value: "item2", text: "Zweite" }]
    }
  };
  creator.locale = "de";
  expect(creator.toolbox.getItemByName("checkbox").json["choices"]).toStrictEqual([
    { value: "item1", text: "Erste" },
    { value: "item2", text: "Zweite" }
  ]);
  creator.locale = "";
  editorLocalization.locales["de"] = oldDeStrings;
});
test("localizable default toolbox JSON, do not override the modified toolbox item JSON", (): any => {
  const creator = new CreatorTester();
  const item = creator.toolbox.getItemByName("dropdown");
  item.json = { type: "dropdown", choices: [1, 2, 3, 4, 5] };
  creator.locale = "de";
  expect(item.json["choices"]).toStrictEqual([1, 2, 3, 4, 5]);
  creator.locale = "";
});
test("Check that d&d not working for toobox invisible items in readOnly mode", (): any => {
  const creator = new CreatorTester();
  const oldOnPointerDown = DragOrClickHelper.prototype.onPointerDown;
  let trace = "";
  DragOrClickHelper.prototype.onPointerDown = () => {
    trace += "processed->";
  };
  creator.toolbox["hiddenItemsListModel"].onPointerDown(undefined, undefined);
  expect(trace).toBe("processed->");
  creator.readOnly = true;
  creator.toolbox["hiddenItemsListModel"].onPointerDown(undefined, undefined);
  expect(trace).toBe("processed->"); //pointer down should not be processed in readOnlyMode;
  DragOrClickHelper.prototype.onPointerDown = oldOnPointerDown;
});
test("Use custom widgets in questionTypes array to keep them in correct order in the toolbox", (): any => {
  CustomWidgetCollection.Instance.clear();
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "first",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return question.name == "question2";
      }
    },
    "customtype"
  );
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "second",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return (<Question>question).getType() == "checkbox";
      }
    },
    "customtype"
  );
  CustomWidgetCollection.Instance.addCustomWidget(
    {
      name: "third",
      widgetIsLoaded: () => {
        return true;
      },
      isFit: (question: Question) => {
        return (<Question>question).getType() == "checkbox";
      },
      showInToolbox: false
    },
    "customtype"
  );
  ComponentCollection.Instance.add(<any>{ name: "comp1", questionJSON: { type: "dropdown", choices: [1, 2, 3, 4, 5] } });
  var toolbox = new QuestionToolbox(["radiogroup", "first", "second", "comp1", "third", "dropdown"]);
  expect(toolbox.items).toHaveLength(5);
  expect(toolbox.items[0].name).toEqual("radiogroup");
  expect(toolbox.items[1].name).toEqual("first");
  expect(toolbox.items[2].name).toEqual("second");
  expect(toolbox.items[3].name).toEqual("comp1");
  expect(toolbox.items[4].name).toEqual("dropdown");
  CustomWidgetCollection.Instance.clear();
  ComponentCollection.Instance.clear();
});

test("Toolbox search", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.searchEnabled = true;
  creator.toolbox.searchManager.filterString = "dRoP";
  expect(creator.toolbox.items.filter(item => item.visible).map(item => item.name)).toEqual(["dropdown", "tagbox", "matrixdropdown"]);
  creator.toolbox.searchManager.filterString = "xdRoP";
  expect(creator.toolbox.items.filter(item => item.visible).map(item => item.name)).toEqual(["matrixdropdown"]);
  creator.toolbox.searchManager.filterString = "read";
  expect(creator.toolbox.items.filter(item => item.visible).map(item => item.name)).toEqual(["expression"]);
});

test("Toolbox search in sub items", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.searchEnabled = true;
  const textItem = creator.toolbox.getItemByName("text") as QuestionToolboxItem;
  expect(textItem.hasSubItems).toBe(true);
  expect(textItem.items.some(i => i.id === "date")).toBe(true);

  creator.toolbox.searchManager.filterString = "date";
  const visibleItems = creator.toolbox.items.filter(item => item.visible);
  expect(visibleItems.map(item => item.name)).toContain("text");

  creator.toolbox.searchManager.filterString = "email";
  const visibleItems2 = creator.toolbox.items.filter(item => item.visible);
  expect(visibleItems2.map(item => item.name)).toContain("text");

  creator.toolbox.searchManager.filterString = "nonexistentsubitem";
  const visibleItems3 = creator.toolbox.items.filter(item => item.visible);
  expect(visibleItems3.map(item => item.name)).not.toContain("text");

  creator.toolbox.searchManager.filterString = "";
  expect(creator.toolbox.items.filter(item => item.visible).length).toBe(creator.toolbox.items.length);
});

test("Toolbox search within categories with titles", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.searchEnabled = true;
  creator.toolbox.showCategoryTitles = true;
  expect(creator.toolbox.getCategoryByName("choice").collapsed).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").collapsed).toBeTruthy();
  expect(creator.toolbox.getCategoryByName("choice").empty).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").empty).toBeFalsy();
  creator.toolbox.searchManager.filterString = "dRoP";
  expect(creator.toolbox.items.filter(item => item.visible).map(item => item.name)).toEqual(["dropdown", "tagbox", "matrixdropdown"]);
  expect(creator.toolbox.getCategoryByName("choice").collapsed).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").collapsed).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("choice").empty).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").empty).toBeTruthy();
  creator.toolbox.searchManager.filterString = "";
  expect(creator.toolbox.getCategoryByName("choice").collapsed).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").collapsed).toBeTruthy();
  expect(creator.toolbox.getCategoryByName("choice").empty).toBeFalsy();
  expect(creator.toolbox.getCategoryByName("text").empty).toBeFalsy();
});

test("Toolbox show search depending on items count", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.searchEnabled = true;
  expect(creator.toolbox.showSearch).toBeTruthy();
  const old = QuestionToolbox.MINELEMENTCOUNT;
  QuestionToolbox.MINELEMENTCOUNT = 30;
  expect(creator.toolbox.showSearch).toBeFalsy();
  QuestionToolbox.MINELEMENTCOUNT = old;
  expect(creator.toolbox.showSearch).toBeTruthy();
  creator.toolbox.searchEnabled = false;
  expect(creator.toolbox.showSearch).toBeFalsy();
});

test("Toolbox child items do not get focus", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.searchEnabled = true;

  const textItem = creator.toolbox.getItemByName("text") as QuestionToolboxItem;
  const toolboxItemTool = new ToolboxToolViewModel(textItem, creator, creator.toolbox); // init popup model
  expect(textItem.popupModel.isFocusedContainer).toBeFalsy();
});

test("Toolbox showSubitems property", (): any => {
  const creator = new CreatorTester();
  const textItem = creator.toolbox.getItemByName("text");
  const toolboxTool = new ToolboxToolViewModel(textItem, creator, creator.toolbox);

  expect(toolboxTool.itemComponent).toBe("svc-toolbox-item-group");

  creator.toolbox.showSubitems = false;
  expect(toolboxTool.itemComponent).toBe("svc-toolbox-item");
});

test("Toolbox tools are list items only inside a list, Bug#8155", (): any => {
  const creator = new CreatorTester();
  const toolbox = creator.toolbox;
  const textItem = toolbox.getItemByName("text") as QuestionToolboxItem;
  const textTool = new ToolboxToolViewModel(textItem, creator, toolbox);
  expect(toolbox.showInSingleCategory).toBeTruthy();
  expect(toolbox.toolboxAriaLabel).toBe("Toolbox");
  expect(textTool.ariaRole).toBe("listitem");
  expect(new ToolboxToolViewModel(toolbox.dotsItem as any, creator, toolbox).ariaRole).toBe("listitem");
  expect(new ToolboxToolViewModel(toolbox.searchItem as any, creator, toolbox).ariaRole).toBeUndefined();

  const subitemsList = textItem.popupModel.contentComponentData.model;
  expect(new ToolboxToolViewModel(textItem.items[0], creator, subitemsList).ariaRole).toBe("listitem");

  toolbox.showCategoryTitles = true;
  expect(toolbox.showInSingleCategory).toBeFalsy();
  expect(textTool.ariaRole).toBeUndefined();
});

test("Toolbox item clearSubitems function", (): any => {
  const creator = new CreatorTester();
  const textItem = creator.toolbox.getItemByName("text") as QuestionToolboxItem;

  expect(textItem.items.length).toBe(13);
  expect(textItem.component).toBe("svc-toolbox-item-group");

  textItem.clearSubitems();
  expect(textItem.items.length).toBe(0);
  expect(textItem.component).toBe("");
});

test("Toolbox item addSubitem function", (): any => {
  const subitemsClassName = "svc-toolbox__item-subtype";
  const creator = new CreatorTester();
  const booleanItem = creator.toolbox.getItemByName("boolean") as QuestionToolboxItem;
  const radioBooleanItem = <IQuestionToolboxItem>{
    id: "boolRadio",
    name: "boolRadio",
    title: "Radio",
  };

  const checkboxBooleanItem = <IQuestionToolboxItem>{
    id: "boolCheckbox",
    name: "boolCheckbox",
    title: "Checkbox",
  };

  const customBooleanItem = <IQuestionToolboxItem>{
    id: "boolCustom",
    name: "boolCustom",
    title: "Custom",
  };
  expect(booleanItem.hasSubItems).toBe(false);

  booleanItem.addSubitem(radioBooleanItem);
  expect(booleanItem.items.length).toBe(1);
  expect(booleanItem.items[0].id).toBe("boolRadio");
  expect(booleanItem.items[0].className).toContain(subitemsClassName);

  booleanItem.addSubitem(checkboxBooleanItem);
  expect(booleanItem.items.length).toBe(2);
  expect(booleanItem.items[0].id).toBe("boolRadio");
  expect(booleanItem.items[1].id).toBe("boolCheckbox");
  expect(booleanItem.items[1].className).toContain(subitemsClassName);

  booleanItem.addSubitem(customBooleanItem, 1);
  expect(booleanItem.items.length).toBe(3);
  expect(booleanItem.items[0].id).toBe("boolRadio");
  expect(booleanItem.items[1].id).toBe("boolCustom");
  expect(booleanItem.items[2].id).toBe("boolCheckbox");
  expect(booleanItem.items[1].className).toContain(subitemsClassName);
});

test("Toolbox item removeSubitem function", (): any => {
  const creator = new CreatorTester();
  const ratingItem = creator.toolbox.getItemByName("rating") as QuestionToolboxItem;

  expect(ratingItem.hasSubItems).toBe(true);
  expect(ratingItem.items.length).toBe(3);

  ratingItem.removeSubitem(ratingItem.items[0]);
  expect(ratingItem.items.length).toBe(2);

  ratingItem.removeSubitem("stars");
  expect(ratingItem.items.length).toBe(1);
  expect(ratingItem.items[0].id).toBe("smileys");
  expect(ratingItem.component).toBe("svc-toolbox-item-group");

  ratingItem.removeSubitem(ratingItem.items[0]);
  expect(ratingItem.hasSubItems).toBe(false);
  expect(ratingItem.component).toBe("");
});

test("ICustomQuestionTypeConfiguration.title should support a localizable, Bug#5904", (): any => {
  editorLocalization.locales["en"] = editorLocalization.getLocale();
  expect(editorLocalization.locales["en"]).toBeTruthy();
  expect(editorLocalization.locales["de"]).toBeTruthy();
  ComponentCollection.Instance.clear();
  ComponentCollection.Instance.add(<any>{
    name: "newquestion",
    title: { en: "New Question en", de: "New Question de" },
    questionJSON: {
      type: "dropdown",
      choices: [1, 2, 3, 4, 5]
    }
  });
  const creator = new CreatorTester({ questionTypes: ["text", "checkbox"] });
  const item = creator.toolbox.getItemByName("newquestion") as QuestionToolboxItem;
  expect(item.titles).toBeTruthy();
  expect(item.title).toBe("New Question en");
  expect(item.locTitle.renderedHtml).toBe("New Question en");
  creator.locale = "de";
  expect(item.title).toBe("New Question de");
  expect(item.locTitle.renderedHtml).toBe("New Question de");
  ComponentCollection.Instance.clear();
});

test("Check toolbox getAnimatedElement methods", (): any => {
  const creator = new CreatorTester();

  const toolbox = creator.toolbox;
  const animationOptions = toolbox["getAnimationOptions"]();
  const rootElement = document.createElement("div");
  const panelElement = document.createElement("div");
  panelElement.className = "svc-toolbox__panel";
  rootElement.appendChild(panelElement);
  toolbox["_rootElementValue"] = rootElement;

  expect(animationOptions.getAnimatedElement()).toBe(panelElement);

  const leaveClass = "svc-toolbox__panel--leave";
  const enterClass = "svc-toolbox__panel--enter";
  const isFlyoutToCompactRunningClass = "svc-toolbox--flyout-to-compact-running";
  surveySettings.animationEnabled = true;
  toolbox.enableOnElementRerenderedEvent();
  expect(animationOptions.isAnimationEnabled()).toBeTruthy();
  toolbox.blockAnimations();
  expect(animationOptions.isAnimationEnabled()).toBeFalsy();
  toolbox.releaseAnimations();
  expect(animationOptions.isAnimationEnabled()).toBeTruthy();
  surveySettings.animationEnabled = false;
  expect(animationOptions.isAnimationEnabled()).toBeFalsy();

  const enterOptions = animationOptions.getEnterOptions && animationOptions.getEnterOptions();
  expect(enterOptions?.cssClass).toBe(enterClass);
  const leaveOptions = animationOptions.getLeaveOptions && animationOptions.getLeaveOptions();
  expect(leaveOptions?.cssClass).toBe(leaveClass);

  surveySettings.animationEnabled = true;
  toolbox.isCompact = true;
  toolbox.isFocused = true;
  expect(toolbox.isFlyoutToCompactRunning).toBeFalsy();
  expect(toolbox.classNames.indexOf(isFlyoutToCompactRunningClass) >= 0).toBeFalsy();
  toolbox.isFocused = false;
  expect(toolbox.isFlyoutToCompactRunning).toBeTruthy();
  expect(toolbox.classNames.indexOf(isFlyoutToCompactRunningClass) >= 0).toBeTruthy();
  leaveOptions?.onAfterRunAnimation && leaveOptions?.onAfterRunAnimation(panelElement);
  expect(toolbox.isFlyoutToCompactRunning).toBeFalsy();
  expect(toolbox.classNames.indexOf(isFlyoutToCompactRunningClass) >= 0).toBeFalsy();
  surveySettings.animationEnabled = false;
});
test("Update subitems on locale change, Bug#6014, #1", (): any => {
  const creator = new CreatorTester({ questionTypes: ["text", "checkbox"] });
  creator.locale = "de";
  const checkbox = creator.toolbox.getItemByName("checkbox") as QuestionToolboxItem;
  expect(checkbox.locTitle.renderedHtml).toBe("Auswahl");
  const text = creator.toolbox.getItemByName("text") as QuestionToolboxItem;
  expect(text.getSubitem("color").locTitle.renderedHtml).toBe("Farbe");
  creator.locale = "en";
});
test("Update subitems on locale change, Bug#6014, #2", (): any => {
  const creator = new CreatorTester({ questionTypes: ["text"] });
  creator.toolbox.addItem({ name: "test1", json: {}, titles: { de: "Test-de", en: "Test" } });
  expect(creator.toolbox.getItemByName("test1").title).toBe("Test");
  creator.locale = "de";
  expect(creator.toolbox.getItemByName("test1").title).toBe("Test-de");

  creator.toolbox.addItem({ name: "test2", json: {}, titles: { de: "Test2-de", default: "Test2" } });
  expect(creator.toolbox.getItemByName("test2").title).toBe("Test2-de");
  creator.locale = "en";
  expect(creator.toolbox.getItemByName("test2").title).toBe("Test2");
  creator.toolbox.addItem({ name: "test3", json: {}, title: "Test3" });
  expect(creator.toolbox.getItemByName("test3").title).toBe("Test3");
  creator.locale = "de";
  expect(creator.toolbox.getItemByName("test3").title).toBe("Test3");
  creator.locale = "en";
  creator.toolbox.addItem({ name: "test4", json: {} });
  expect(creator.toolbox.getItemByName("test4").title).toBe("test4");
});
test("Get default toolbox categories", (): any => {
  ComponentCollection.Instance.add({ name: "test", title: "Test", questionJSON: { "type": "text", "title": "1" } });
  const creator = new CreatorTester({ questionTypes: ["text"] });
  const categories = creator.toolbox.getDefaultCategories();
  expect(categories.map(c => ({ name: c.name, items: c.items.map(i => i.name) }))).toEqual([{ name: "text", items: ["text"] }, { name: "general", items: ["test"] }]);
  ComponentCollection.Instance.remove("test");
});
test("toolbox category localization Bug#7284", (): any => {
  const creator = new CreatorTester();
  creator.toolbox.showCategoryTitles = true;
  expect(creator.toolbox.categories[0].title).toBe("Choice Questions");
  creator.locale = "de";
  expect(creator.toolbox.categories[0].title).toBe("Auswahl-Fragen");
});

test("Sidebar: toolboxAction title is localized with locTitleName ed.toolbox", () => {
  const creator = new CreatorTester({ toolboxLocation: "sidebar" });
  const toolboxAction = creator.getActionBarItem("svd-toolbox");
  expect(toolboxAction).toBeTruthy();
  expect(toolboxAction.locTitleName).toEqual("ed.toolbox");
  expect(toolboxAction.title).toEqual("Toolbox");

  creator.locale = "de";
  expect(toolboxAction.title).toEqual("Werkzeugleiste");
  expect(toolboxAction.locTitle?.text).toEqual("Werkzeugleiste");

  creator.locale = "";
  expect(toolboxAction.title).toEqual("Toolbox");
});