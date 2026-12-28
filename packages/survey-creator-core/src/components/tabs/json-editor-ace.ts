import { SurveyModel, property } from "survey-core";
import { SurveyCreatorModel } from "../../creator-base";
import { ICreatorPlugin } from "../../creator-settings";
import { getLocString } from "../../editorLocalization";
import { SurveyTextWorker } from "../../textWorker";
import {
  JsonEditorBaseModel,
  TabJsonEditorBasePlugin
} from "./json-editor-plugin";
import "./json-editor-ace.scss";
import { DomWindowHelper } from "survey-core";
export class AceJsonEditorModel extends JsonEditorBaseModel {
  public static aceBasePath: string = "";
  private aceEditor: any;
  @property() private aceCanUndo: boolean = false;
  @property() private aceCanRedo: boolean = false;

  constructor(creator: SurveyCreatorModel) {
    super(creator);
  }

  protected getText(): string {
    return !!this.aceEditor ? this.aceEditor.getValue() : "";
  }
  protected setText(value: string): void {
    this.isProcessingImmediately = true;
    this.aceEditor.setValue(value);
    this.aceEditor.renderer.updateFull(true);
    this.aceEditor.getSession().getUndoManager().reset();
    this.processErrors(value);
    this.isProcessingImmediately = false;
  }
  protected replaceText(value: string): void {
    this.isProcessingImmediately = true;
    this.aceEditor.setValue(value, -1);
    this.aceEditor.renderer.updateFull(true);
    this.processErrors(value);
    this.isProcessingImmediately = false;
  }

  public init(aceEditor: any): void {
    const window = DomWindowHelper.getWindow();
    this.aceEditor = aceEditor;
    if (!!this.editorState) {
      this.aceEditor.setSession(this.editorState.data);
    }
    const aceModules = (window?.["ace"] as any)?.define?.modules;
    if (!(aceModules && aceModules["ace/ext/searchbox"])) {
      this.aceEditor.commands["removeCommand"]("find");
    }
    this.aceEditor.setReadOnly(this.readOnly);
    if (AceJsonEditorModel.aceBasePath) {
      try {
        window?.["ace"]["config"].set("basePath", AceJsonEditorModel.aceBasePath);
        this.aceEditor.session.setMode("ace/mode/json");
      } catch{ }
    }
    this.aceEditor.setShowPrintMargin(false);
    this.aceEditor.getSession().on("change", this.onSessionChange);
    this.aceEditor.getSession().setUseWorker(true);
    SurveyTextWorker.newLineChar =
      this.aceEditor.session.doc.getNewLineCharacter();
    this.onPluginActivate();
  }
  private onSessionChange = (): void => {
    this.onTextChanged();
  };
  // The session holds the text, its undo history, the cursor and the scroll position. The editor
  // of a closed tab is not destroyed, so it gets an empty session in exchange: one session must
  // not stay in two editors.
  protected getEditorStateData(): any {
    const ace = DomWindowHelper.getWindow()?.["ace"];
    if (!this.aceEditor || typeof ace?.createEditSession !== "function") return undefined;
    const session = this.aceEditor.getSession();
    session.off("change", this.onSessionChange);
    this.aceEditor.setSession(ace.createEditSession(""));
    return session;
  }

  public onPluginActivate(): void {
    super.onPluginActivate();
    this.aceEditor.setFontSize(14);
    if (this.creator.preferredColorPalette === "dark") {
      this.aceEditor.setTheme("ace/theme/clouds_midnight");
    }
  }

  private updateUndoRedoState(): void {
    const undoManager: any = this.aceEditor
      .getSession()
      .getUndoManager();
    this.aceCanUndo = undoManager.hasUndo();
    this.aceCanRedo = undoManager.hasRedo();
  }
  protected onTextChanged(): void {
    this.updateUndoRedoState();
    // Every change of the document counts, the way the textarea counts it; the activation resets
    // the flag itself. It is not read from undoManager.isClean(): Ace syncs its revision after the
    // "change" of an undo or a redo has fired, so at that moment the manager still describes the
    // step before, and a redone edit read as clean. Nor does it wait for the focus: the Fix button
    // activated from the keyboard and a replace from the search box change the text while the
    // editor is not focused.
    this.isJSONChanged = true;
    super.onTextChanged();
  }
  private createAnnotations(errors: any[]): any[] {
    const annotations: any[] = [];
    for (let i = 0; i < errors.length; i++) {
      const error: any = errors[i];
      const annotation: any = {
        row: error.rowAt,
        column: error.columnAt,
        text: error.text,
        type: "error"
      };
      annotations.push(annotation);
    }
    return annotations;
  }
  protected setErrors(errors: any[]): void {
    super.setErrors(errors);
    // only the blocking errors are annotated in the gutter - a warning is advice, not a mark
    this.aceEditor.getSession().setAnnotations(this.createAnnotations(errors.filter(error => error.isBlocking)));
    setTimeout(() => this.aceEditor.resize());
  }
  protected gotoError(at: number, row: number, column: number): void {
    this.aceEditor.focus();
    // gotoLine takes a 1-based line and a 0-based column, and centres the line itself when it
    // is not fully visible. scrollCursorIntoView reads a 0-based position, and null means the
    // current cursor - the one gotoLine has just moved, so it runs after it and not before.
    this.aceEditor.gotoLine(row + 1, column);
    this.aceEditor.renderer.scrollCursorIntoView(null, 0.5);
  }
  public onEditorActivated(): void {
    this.aceEditor.getSession().getUndoManager().markClean();
    this.updateUndoRedoState();
    this.aceEditor.focus();
  }
}

export class TabJsonEditorAcePlugin
  extends TabJsonEditorBasePlugin
  implements ICreatorPlugin {
  protected createModel(
    creator: SurveyCreatorModel
  ): JsonEditorBaseModel {
    return new AceJsonEditorModel(creator);
  }
  public static hasAceEditor(): boolean {
    const window = DomWindowHelper.getWindow();
    return !!window && typeof window["ace"] !== "undefined";
  }
}
