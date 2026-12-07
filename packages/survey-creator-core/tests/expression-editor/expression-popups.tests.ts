import { PopupModel, createPopupViewModel, settings } from "survey-core";
import { CreatorTester } from "../creator-tester";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";

function createEditor(): ExpressionEditorModel {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "age" }, { type: "text", name: "target" }] };
  const q = creator.survey.getQuestionByName("target");
  return new ExpressionEditorModel({ survey: creator.survey, obj: q, propertyName: "visibleIf", isCondition: true, options: creator });
}

describe("Expression editor: the suggestions popup's onHiding patch", () => {
  test("PopupModel has the onHiding the patch wraps; a hide that ends while the popup is open again skips it", () => {
    // the patch replaces this survey-core member: a rename or a removal there breaks it with no compile error
    expect(typeof PopupModel.prototype.onHiding).toBe("function");
    const original = vi.spyOn(PopupModel.prototype, "onHiding");
    try {
      const popup = createEditor().suggestionsPopup;
      expect(popup.onHiding).not.toBe(PopupModel.prototype.onHiding);
      popup.isVisible = true;
      popup.onHiding();
      expect(original).not.toHaveBeenCalled();
      popup.isVisible = false;
      popup.onHiding();
      expect(original).toHaveBeenCalledTimes(1);
    } finally {
      original.mockRestore();
    }
  });
  test("survey-core's popup view model calls onHiding when a hide ends", () => {
    // with no animation the hide ends at once
    const animationEnabled = settings.animationEnabled;
    settings.animationEnabled = false;
    try {
      const editor = createEditor();
      const popup = editor.suggestionsPopup;
      const viewModel = createPopupViewModel(popup);
      let calls = 0;
      const onHiding = popup.onHiding;
      popup.onHiding = () => {
        calls++;
        onHiding.call(popup);
      };
      editor.setText("{", 1);
      expect(editor.isSuggestionsVisible).toBe(true);
      expect(calls).toBe(0);
      editor.closeSuggestions();
      expect(calls).toBe(1);
      viewModel.dispose();
    } finally {
      settings.animationEnabled = animationEnabled;
    }
  });
});
