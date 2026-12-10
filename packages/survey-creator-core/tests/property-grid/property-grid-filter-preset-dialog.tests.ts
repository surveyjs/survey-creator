import { ActionContainer, QuestionMatrixDynamicModel, filterPresetDialogComponentName, settings as surveySettings } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { PropertyGridModelTester } from "./property-grid.base";

// A Filter Control preset in the property grid (survey-creator#8254): the button in the title of its
// expression opens survey-core's Edit Preset dialog, where the author picks the fields and their
// conditions instead of typing the expression. Apply writes the preset, one undo step.
const json = { elements: [
  { type: "matrixdynamic", name: "m", columns: [
    { name: "country", cellType: "dropdown", choices: ["de", "fr"] },
    { name: "age", cellType: "text", inputType: "number" }] },
  { type: "filter", name: "f", targetQuestion: "m", presets: [{ name: "adults", title: "Adults", expression: "{age} > 18" }] },
  { type: "filter", name: "nofields", presets: [{ name: "p1", expression: "{x} > 1" }] }] };

function createCreator(): CreatorTester {
  const creator = new CreatorTester();
  creator.JSON = json;
  return creator;
}
function getExpressionEditor(creator: CreatorTester, filterName: string = "f"): any {
  const grid = new PropertyGridModelTester(creator.survey.getQuestionByName(filterName), creator);
  const row = (<QuestionMatrixDynamicModel>grid.survey.getQuestionByName("presets")).visibleRows[0];
  row.showDetailPanel();
  return row.detailPanel.getQuestionByName("expression");
}
function getDialogAction(question: any): any {
  return question.getTitleActions().filter((a: any) => a.id === "property-grid-filter-preset-dialog")[0];
}

describe("Property grid: a filter preset's dialog", () => {
  let savedShowDialog: any;
  let dialogs: Array<any>;
  beforeEach(() => {
    savedShowDialog = surveySettings.showDialog;
    dialogs = [];
    surveySettings.showDialog = <any>((options: any) => {
      const footerToolbar = new ActionContainer();
      footerToolbar.setItems([{ id: "cancel", title: "Cancel" }, { id: "apply", title: "Apply" }]);
      const popup = { options: options, footerToolbar: footerToolbar, apply: () => options.onApply() };
      dialogs.push(popup);
      return popup;
    });
  });
  afterEach(() => { surveySettings.showDialog = savedShowDialog; });
  function open(creator: CreatorTester): { popup: any, dialog: any, editor: any } {
    const editor = getExpressionEditor(creator);
    getDialogAction(editor).action();
    const popup = dialogs[dialogs.length - 1];
    return { popup: popup, dialog: popup.options.data.holder.presetDialog, editor: editor };
  }

  test("the button is in the expression's title, after its help", () => {
    const editor = getExpressionEditor(createCreator());
    const action = getDialogAction(editor);
    expect([action.iconName, action.title, action.enabled], "#1").toEqual(["icon-wizard", "Edit", true]);
    const ids = editor.getTitleActions().map((a: any) => a.id);
    expect(ids.indexOf("property-grid-filter-preset-dialog") > ids.indexOf("property-grid-help"), "#2").toBe(true);
  });
  test("disabled while the control has no fields to filter by", () => {
    expect(getDialogAction(getExpressionEditor(createCreator(), "nofields")).enabled).toBe(false);
  });
  test("opens survey-core's Edit Preset dialog on the row's preset", () => {
    const creator = createCreator();
    const { popup, dialog } = open(creator);
    const preset = (<any>creator.survey.getQuestionByName("f")).presets[0];
    expect([popup.options.componentName, popup.options.title, dialog.preset === preset, dialog.isReadOnly], "#1")
      .toEqual([filterPresetDialogComponentName, "Edit Filter Preset", true, false]);
    expect(popup.options.data.holder.cssClasses, "#2").toBe((<any>creator.survey.getQuestionByName("f")).cssClasses);
  });
  test("shown as survey-core shows it: Save, and the dialog's own width", () => {
    const { popup } = open(createCreator());
    expect(popup.footerToolbar.getActionById("apply").title, "#1").toBe("Save");
    const classes: Array<string> = popup.options.cssClass.split(" ");
    expect(["svc-creator-popup", "sd-filter-modal", "sd-filter-preset-dialog"].every(c => classes.indexOf(c) > -1), "#2").toBe(true);
    expect([classes.indexOf("svc-property-editor"), classes.indexOf("sd-filter-modal--mobile"), popup.options.displayMode], "#3")
      .toEqual([-1, -1, "popup"]);
  });
  test("in Creator's mobile view: the mobile frame over the whole screen", () => {
    const creator = createCreator();
    creator.isMobileView = true;
    const { popup, dialog } = open(creator);
    expect([popup.options.cssClass.split(" ").indexOf("sd-filter-modal--mobile") > -1, popup.options.displayMode], "#1").toEqual([true, "overlay"]);
    expect(dialog.survey.isMobile, "#2").toBe(true);
  });
  test("Apply writes the preset, the grid shows it, and one undo takes it back", () => {
    const creator = createCreator();
    const { popup, dialog, editor } = open(creator);
    const preset = (<any>creator.survey.getQuestionByName("f")).presets[0];
    dialog.editor.survey.getQuestionByName("f0_value").value = 21;
    dialog.form.setValue("presetTitle", "Over 21");
    expect(preset.expression, "#1: nothing before Apply").toBe("{age} > 18");
    expect(popup.options.onApply(), "#2").toBe(true);
    expect([preset.expression, preset.title, editor.value], "#3").toEqual(["{age} > 21", "Over 21", "{age} > 21"]);
    creator.undo();
    expect([preset.expression, preset.title], "#4").toEqual(["{age} > 18", "Adults"]);
  });
  test("an error keeps the dialog open and writes nothing", () => {
    const creator = createCreator();
    const { popup, dialog } = open(creator);
    dialog.form.setValue("presetTitle", "");
    expect(popup.options.onApply(), "#1").toBe(false);
    expect((<any>creator.survey.getQuestionByName("f")).presets[0].title, "#2").toBe("Adults");
  });
  test("closing the dialog disposes it", () => {
    const { popup, dialog } = open(createCreator());
    const holder = popup.options.data.holder;
    popup.options.onCancel();
    popup.options.onHide();
    expect([dialog.isDisposed, holder.isDisposed]).toEqual([true, true]);
  });
  test("Enter in the dialog applies it as its Apply does", () => {
    const creator = createCreator();
    const { dialog } = open(creator);
    dialog.editor.survey.getQuestionByName("f0_value").value = 30;
    dialog.onEnterKey();
    expect((<any>creator.survey.getQuestionByName("f")).presets[0].expression).toBe("{age} > 30");
  });
});
