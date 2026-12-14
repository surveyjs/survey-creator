import { PopupModel, createPopupViewModel, settings } from "survey-core";
import { ExpressionEditorModel } from "../../src/expression-editor/expression-editor";
import { createCreator, createEditor } from "./helpers";

function createTargetEditor(): ExpressionEditorModel {
  const creator = createCreator({ elements: [{ type: "text", name: "age" }, { type: "text", name: "target" }] });
  return createEditor(creator, "target", "visibleIf");
}

describe("Expression editor: the suggestions popup's onHiding patch", () => {
  test("PopupModel has the onHiding the patch wraps; a hide that ends while the popup is open again skips it", () => {
    // the patch replaces this survey-core member: a rename or a removal there breaks it with no compile error
    expect(typeof PopupModel.prototype.onHiding).toBe("function");
    const original = vi.spyOn(PopupModel.prototype, "onHiding");
    try {
      const popup = createTargetEditor().suggestionsPopup;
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
      const editor = createTargetEditor();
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

describe("Expression editor: the suggestions list", () => {
  test("the list has an accessible name: a listbox needs one", () => {
    const list = createTargetEditor().suggestionsList;
    expect(list.listRole).toBe("listbox");
    expect(list.listAriaLabel).toBe("Suggestions");
  });
});
