import { MonacoJsonEditorModel, TabJsonEditorMonacoPlugin } from "../../src/components/tabs/json-editor-monaco";
import { TabJsonEditorAcePlugin } from "../../src/components/tabs/json-editor-ace";
import { TabJsonEditorTextareaPlugin } from "../../src/components/tabs/json-editor-textarea";
import { CreatorTester } from "../creator-tester";
import { SurveyTextWorker } from "../../src/textWorker";

const lineHeight = 19;
// setValue drops the undo history, the way Monaco does; edit is a keystroke the history keeps, as
// a closed step. Edits pushed while a step is open join it: popStackElement opens the last step,
// pushStackElement closes the open one. applyEdits changes the text out of the history.
function createTextModelMock(language: string): any {
  let value = "";
  let eol = "\r\n";
  let isStepOpen = false;
  const undoStack: Array<string> = [];
  const redoStack: Array<string> = [];
  const textModel: any = {
    language: language, isDisposed: false, onChange: () => { },
    getValue: () => value,
    setValue(text: string) {
      undoStack.length = 0;
      redoStack.length = 0;
      isStepOpen = false;
      textModel.replace(text);
    },
    edit(text: string) {
      undoStack.push(value);
      redoStack.length = 0;
      isStepOpen = false;
      textModel.replace(text);
    },
    pushEditOperations(operations: Array<any>) {
      if (!isStepOpen) undoStack.push(value);
      redoStack.length = 0;
      isStepOpen = true;
      textModel.applyEdits(operations);
    },
    applyEdits(operations: Array<any>) {
      const edits = operations.map(op => ({ start: textModel.getOffsetAt({ lineNumber: op.range.startLineNumber, column: op.range.startColumn }), end: textModel.getOffsetAt({ lineNumber: op.range.endLineNumber, column: op.range.endColumn }), text: op.text }));
      edits.sort((a, b) => b.start - a.start).forEach(e => { value = value.substring(0, e.start) + e.text + value.substring(e.end); });
      textModel.onChange();
    },
    pushStackElement() { isStepOpen = false; },
    popStackElement() { isStepOpen = undoStack.length > 0; },
    canUndo: () => undoStack.length > 0,
    canRedo: () => redoStack.length > 0,
    undo() {
      isStepOpen = false;
      if (undoStack.length === 0) return;
      redoStack.push(value);
      textModel.replace(undoStack.pop());
    },
    redo() {
      isStepOpen = false;
      if (redoStack.length === 0) return;
      undoStack.push(value);
      textModel.replace(redoStack.pop());
    },
    get undoSteps() { return undoStack.length; },
    replace(text: string) {
      value = text;
      if (text.indexOf("\n") > -1) eol = text.indexOf("\r\n") > -1 ? "\r\n" : "\n";
      textModel.onChange();
    },
    getEOL: () => eol,
    getPositionAt(offset: number) {
      const before = value.substring(0, offset);
      return { lineNumber: before.split("\n").length, column: offset - (before.lastIndexOf("\n") + 1) + 1 };
    },
    getOffsetAt(position: any) {
      let lineStart = 0;
      for (let i = 1; i < position.lineNumber; i++) lineStart = value.indexOf("\n", lineStart) + 1;
      return lineStart + position.column - 1;
    },
    getLineCount: () => value.split("\n").length,
    getLineMaxColumn: (line: number) => value.split("\n")[line - 1].length + 1,
    dispose() { textModel.isDisposed = true; },
  };
  return textModel;
}
function createEditorMock(options: any): any {
  const textModel = options.model;
  const editor: any = {
    options: options, position: undefined, revealed: undefined, viewState: undefined, isDisposed: false, focusCount: 0,
    selection: { selectionStartLineNumber: 1, selectionStartColumn: 1, positionLineNumber: 1, positionColumn: 1 },
    scrollTop: 0,
    getValue: () => textModel.getValue(),
    setValue: (text: string) => textModel.setValue(text),
    undoStops: 0,
    pushUndoStop() { editor.undoStops++; textModel.pushStackElement(); },
    executeEdits(source: string, operations: Array<any>) {
      textModel.pushEditOperations(operations);
      return true;
    },
    getSelection: () => editor.selection,
    setSelection(selection: any) { editor.selection = selection; },
    getTopForLineNumber: (line: number) => (line - 1) * lineHeight,
    getScrollTop: () => editor.scrollTop,
    setScrollTop(top: number) { editor.scrollTop = top; },
    getModel: () => textModel,
    onDidChangeModelContent(handler: () => void) {
      textModel.onChange = handler;
      return { dispose() { textModel.onChange = () => { }; } };
    },
    focus() { editor.focusCount++; },
    setPosition(pos: any) { editor.position = pos; },
    revealPositionInCenterIfOutsideViewport(pos: any) { editor.revealed = pos; },
    saveViewState: () => ({ position: editor.position, selection: editor.selection, scrollTop: editor.scrollTop }),
    restoreViewState(state: any) { editor.viewState = state; editor.selection = state.selection; editor.scrollTop = state.scrollTop; },
    dispose() { editor.isDisposed = true; },
  };
  return editor;
}
function createMonacoMock(): any {
  const monaco: any = {
    markers: undefined, markerOwner: undefined, instance: undefined,
    MarkerSeverity: { Error: 8 },
    editor: {
      createModel(value: string, language: string) {
        const textModel = createTextModelMock(language);
        textModel.setValue(value);
        return textModel;
      },
      create(element: HTMLElement, options: any) {
        monaco.instance = createEditorMock(options);
        return monaco.instance;
      },
      setModelMarkers(model: any, owner: string, markers: Array<any>) {
        monaco.markerOwner = owner;
        monaco.markers = markers;
      },
    },
  };
  return monaco;
}

let monaco: any;
beforeEach(() => {
  monaco = createMonacoMock();
  (<any>window).monaco = monaco;
});
afterEach(() => {
  delete (<any>window).monaco;
  SurveyTextWorker.newLineChar = "\n";
});

test("Monaco is detected by window.monaco", () => {
  expect(TabJsonEditorMonacoPlugin.hasMonacoEditor()).toBeTruthy();
  delete (<any>window).monaco;
  expect(TabJsonEditorMonacoPlugin.hasMonacoEditor()).toBeFalsy();
  (<any>window).monaco = {};
  expect(TabJsonEditorMonacoPlugin.hasMonacoEditor()).toBeFalsy();
});

test("Creator uses Monaco for the JSON tab when it is on the page, before Ace", () => {
  const oldFunc = TabJsonEditorAcePlugin.hasAceEditor;
  TabJsonEditorAcePlugin.hasAceEditor = (): boolean => true;
  try {
    const creator = new CreatorTester();
    expect(creator.getPlugin("json")).toBeInstanceOf(TabJsonEditorMonacoPlugin);
    expect(creator.tabs.filter(tab => tab.id === "json")[0].componentContent).toBe("svc-tab-json-editor-monaco");
    delete (<any>window).monaco;
    expect(new CreatorTester().getPlugin("json")).toBeInstanceOf(TabJsonEditorAcePlugin);
    TabJsonEditorAcePlugin.hasAceEditor = (): boolean => false;
    expect(new CreatorTester().getPlugin("json")).toBeInstanceOf(TabJsonEditorTextareaPlugin);
  } finally {
    TabJsonEditorAcePlugin.hasAceEditor = oldFunc;
  }
});

test("Monaco: init creates a JSON editor with the creator text", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  const editor = monaco.instance;
  expect(editor.getModel().language).toBe("json");
  expect(editor.options.readOnly).toBeFalsy();
  expect(editor.options.theme).toBeUndefined();
  expect(model.text).toBe(creator.text);
  expect(model.isJSONChanged).toBeFalsy();
  expect(editor.focusCount).toBe(1);
  model.dispose();
});

test("Monaco: read-only creator and dark palette", () => {
  const creator = new CreatorTester();
  creator.readOnly = true;
  creator.preferredColorPalette = "dark";
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  expect(monaco.instance.options.readOnly).toBeTruthy();
  expect(monaco.instance.options.theme).toBe("vs-dark");
  model.dispose();
});

test("Monaco marks only the blocking errors", () => {
  const creator = new CreatorTester();
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  model.text = JSON.stringify({
    pages: [{ name: "p1", elements: [{ type: "text", name: "q1", nosuch: 1 }] }, { name: "p2" }]
  }, null, 2);
  const errors = model.errorList.actions.map(a => a.data.error);
  expect(errors.map(e => e.isBlocking)).toEqual([true, false]);
  expect(monaco.markerOwner).toBe(MonacoJsonEditorModel.markerOwner);
  expect(monaco.markers).toHaveLength(1);
  expect(monaco.markers[0].severity).toBe(monaco.MarkerSeverity.Error);
  expect(monaco.markers[0].startLineNumber).toBe(errors[0].rowAt + 1);
  expect(monaco.markers[0].message).toBe(errors[0].text);
  model.text = "{}";
  expect(monaco.markers).toHaveLength(0);
  model.dispose();
});

test("Monaco: an edit reaches the survey", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  monaco.instance.setValue(model.text.replace("q1", "q_renamed"));
  expect(model.isJSONChanged).toBeTruthy();
  expect(model.applyChanges()).toBe(true);
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q_renamed"]);
  model.dispose();
});

test("Monaco: errors get the line the text has them on, though an empty model starts with CRLF", () => {
  const creator = new CreatorTester();
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  model.text = JSON.stringify({ elements: [{ type: "text", name: "q1" }, { type: "text", name: "q1" }] }, null, 2);
  const error = model.errorList.actions[0].data.error;
  expect(SurveyTextWorker.newLineChar).toBe("\n");
  expect(error.rowAt).toBe(model.text.substring(0, error.at).split("\n").length - 1);
  expect(error.rowAt).toBeGreaterThan(0);
  model.dispose();
});

test("Monaco: a click on an error moves the cursor to it", () => {
  const creator = new CreatorTester();
  const model = new MonacoJsonEditorModel(creator);
  model.init(document.createElement("div"));
  model.text = JSON.stringify({ elements: [{ type: "text", name: "q1", nosuch: 1 }] }, null, 2);
  const error = model.errorList.actions[0].data.error;
  model.errorList.onItemClick(<any>model.errorList.actions[0]);
  const expected = { lineNumber: error.rowAt + 1, column: error.columnAt + 1 };
  expect(monaco.instance.position).toEqual(expected);
  expect(monaco.instance.revealed).toEqual(expected);
  model.dispose();
});

test("Monaco: leaving the tab applies the text and disposes the editor", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const editor = monaco.instance;
  editor.setValue(model.text.replace("q1", "q2"));
  creator.activeTab = "designer";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q2"]);
  expect(editor.isDisposed).toBeTruthy();
  expect(plugin.model).toBeUndefined();
});

test("Monaco: init on a remounted element disposes the editor created before", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  const model = new MonacoJsonEditorModel(creator);
  const element = document.createElement("div");
  model.init(element);
  const create = monaco.editor.create;
  let disposedBeforeCreate: boolean | undefined;
  monaco.editor.create = (el: HTMLElement, options: any) => {
    disposedBeforeCreate = monaco.instance.isDisposed;
    return create(el, options);
  };
  model.init(element);
  expect(disposedBeforeCreate).toBeTruthy();
  expect(JSON.parse(model.text)).toEqual({ pages: [{ name: "page1", elements: [{ type: "text", name: "q1" }] }] });
  model.dispose();
});

test("Monaco: the undo history, the cursor and the scroll survive a tab switch", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const firstEditor = monaco.instance;
  const textModel = firstEditor.getModel();
  const original = textModel.getValue();
  const edited = original.replace("q1", "q2");
  textModel.edit(edited);
  firstEditor.setPosition({ lineNumber: 3, column: 5 });
  creator.activeTab = "preview";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q2"]);
  expect(firstEditor.isDisposed).toBeTruthy();
  expect(textModel.isDisposed).toBeFalsy();

  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const editor = monaco.instance;
  expect(editor).not.toBe(firstEditor);
  expect(editor.getModel()).toBe(textModel);
  expect(editor.viewState.position).toEqual({ lineNumber: 3, column: 5 });
  expect(model.text).toBe(edited);
  expect(model.isJSONChanged).toBeFalsy();
  textModel.undo();
  expect(model.text).toBe(original);
  creator.activeTab = "designer";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q1"]);
});

test("Monaco: the survey changed on another tab starts the undo history anew", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  textModel.edit(textModel.getValue().replace("q1", "q2"));
  creator.activeTab = "designer";
  creator.survey.pages[0].addNewQuestion("text", "q3");

  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  expect(monaco.instance.viewState).toBeUndefined();
  expect(model.text).toBe(creator.text);
  textModel.undo();
  expect(model.text).toBe(creator.text);
});

test("Monaco: the text model kept for the closed tab is disposed with the creator", () => {
  const creator = new CreatorTester();
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  creator.activeTab = "designer";
  expect(textModel.isDisposed).toBeFalsy();
  creator.dispose();
  expect(textModel.isDisposed).toBeTruthy();
});

test("Monaco: the format action takes no undo step of its own", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  const original = textModel.getValue();
  const compact = "{\"elements\":[{\"type\":\"text\",\"name\":\"q2\"}]}";
  const formatted = JSON.stringify(JSON.parse(compact), null, 2);
  textModel.edit(compact);
  expect(model.isJSONChanged).toBeTruthy();
  creator.getActionBarItem("svc-json-format").action();
  expect(model.text).toBe(formatted);
  expect(model.isJSONChanged).toBeTruthy();
  expect(textModel.undoSteps).toBe(1);
  textModel.undo();
  expect(model.text).toBe(original);
  textModel.redo();
  expect(model.text).toBe(formatted);
});

test("Monaco: the format action leaves an empty undo history empty", () => {
  const creator = new CreatorTester();
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>(<TabJsonEditorMonacoPlugin>creator.getPlugin("json")).model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  model.text = "{\"elements\":[{\"type\":\"text\",\"name\":\"q1\"}]}";
  creator.getActionBarItem("svc-json-format").action();
  expect(model.text).toBe(JSON.stringify({ elements: [{ type: "text", name: "q1" }] }, null, 2));
  expect(textModel.canUndo()).toBeFalsy();
  expect(textModel.canRedo()).toBeFalsy();
});

test("Monaco: the text is formatted when the tab is opened again, with the selection, the scroll and the undo history kept", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  const original = textModel.getValue();
  const compact = "{\"elements\":[{\"type\":\"text\",\"name\":\"q2\"}]}";
  textModel.edit(compact);
  const qColumn = compact.indexOf("q2") + 1;
  monaco.instance.selection = { selectionStartLineNumber: 1, selectionStartColumn: qColumn, positionLineNumber: 1, positionColumn: qColumn + 2 };
  creator.activeTab = "designer";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q2"]);

  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const editor = monaco.instance;
  expect(editor.getModel()).toBe(textModel);
  const formatted = JSON.stringify(JSON.parse(compact), null, 2);
  expect(model.text).toBe(formatted);
  const selection = editor.selection;
  expect(textModel.getOffsetAt({ lineNumber: selection.selectionStartLineNumber, column: selection.selectionStartColumn })).toBe(formatted.indexOf("q2"));
  expect(textModel.getOffsetAt({ lineNumber: selection.positionLineNumber, column: selection.positionColumn })).toBe(formatted.indexOf("q2") + 2);
  expect(selection.positionLineNumber).toBe(5);
  expect(editor.scrollTop).toBe(4 * lineHeight);
  expect(model.isJSONChanged).toBeFalsy();
  expect(model.hasErrors).toBeFalsy();
  textModel.undo();
  expect(model.text).toBe(original);
});

test("Monaco: the format action keeps the comments and the values as they are written", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>(<TabJsonEditorMonacoPlugin>creator.getPlugin("json")).model;
  model.init(document.createElement("div"));
  monaco.instance.getModel().edit("{/* survey */\"elements\":[{\"type\":\"text\",\"name\":\"q1\",\"maxLength\":12345678901234567890}] // end\n}");
  creator.getActionBarItem("svc-json-format").action();
  expect(model.text).toBe([
    "{ /* survey */",
    "  \"elements\": [",
    "    {",
    "      \"type\": \"text\",",
    "      \"name\": \"q1\",",
    "      \"maxLength\": 12345678901234567890",
    "    }",
    "  ] // end",
    "}"
  ].join("\n"));
});

test("Monaco: a formatted text with CRLF line breaks is not formatted again", () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>(<TabJsonEditorMonacoPlugin>creator.getPlugin("json")).model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  textModel.edit(creator.text.replace(/\n/g, "\r\n"));
  creator.getActionBarItem("svc-json-format").action();
  expect(monaco.instance.undoStops).toBe(0);
});
