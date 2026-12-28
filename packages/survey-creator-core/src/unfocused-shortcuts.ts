import { DomDocumentHelper } from "survey-core";
import { SurveyCreatorModel } from "./creator-base";

// Runs the Creator's keyboard shortcuts while no element has the focus. The browser sends the keys to the
// document's body then, and they never reach the Creator's root element, which the Creator listens to. This
// is so after a click on something that does not take the focus, or after Enter in an inline editor.
// Only the shortcuts with Ctrl or Cmd: a plain key needs the focus to show what it applies to. Otherwise
// Delete pressed after leaving a title editor would delete the question.
// The body belongs to the whole page, so the keys are the Creator's only while the user works in it: the last
// click or focus was not in another part of the page (another Creator, for example).
// Attached while the Creator's root element is rendered, so that a Creator removed from the page without
// dispose() neither takes the keys nor stays in memory.
export class UnfocusedShortcuts {
  private document: Document;
  private isUserInCreator: boolean;

  constructor(private creator: SurveyCreatorModel) { }

  public attach(): void {
    this.detach();
    this.document = DomDocumentHelper.getDocument();
    if (!this.document) return;
    this.isUserInCreator = true;
    this.document.addEventListener("keydown", this.onKeyDown);
    // Capturing: a handler that stops the event does not hide it
    this.document.addEventListener("pointerdown", this.onUserAction, true);
    this.document.addEventListener("focusin", this.onUserAction, true);
  }
  public detach(): void {
    if (!this.document) return;
    this.document.removeEventListener("keydown", this.onKeyDown);
    this.document.removeEventListener("pointerdown", this.onUserAction, true);
    this.document.removeEventListener("focusin", this.onUserAction, true);
    this.document = undefined;
  }
  private onUserAction = (event: Event): void => {
    const path = event.composedPath();
    // The Creator's popups and dialogs are rendered outside its root element
    if (path.some((node: any) => !!node.classList && node.classList.contains("sv-popup"))) return;
    this.isUserInCreator = path.indexOf(this.creator.rootElement) > -1;
  };
  private onKeyDown = (event: KeyboardEvent): void => {
    if (!this.isUserInCreator || event.defaultPrevented || event.target !== this.document.body) return;
    if (!event.ctrlKey && !event.metaKey) return;
    const shortcuts = this.creator.findSuitableShortcuts(event);
    if (shortcuts.length === 0) return;
    // The browser has an undo and redo of its own: they would change the text of the last edited element
    if (event.keyCode === 89 || event.keyCode === 90) event.preventDefault();
    shortcuts.forEach(shortcut => shortcut.execute(this.creator.selectedElement));
  };
}
