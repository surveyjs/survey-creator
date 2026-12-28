import { MonacoJsonEditorModel, TabJsonEditorMonacoPlugin } from "../../src/components/tabs/json-editor-monaco";
import { TabJsonEditorAcePlugin } from "../../src/components/tabs/json-editor-ace";
import { TabJsonEditorTextareaPlugin } from "../../src/components/tabs/json-editor-textarea";
import { CreatorTester } from "../creator-tester";
import { SurveyTextWorker } from "../../src/textWorker";
import { settings } from "../../src/creator-settings";

// setValue drops the undo history, the way Monaco does; edit is a keystroke the history keeps
function createTextModelMock(language: string): any {
  let value = "";
  let eol = "\r\n";
  const undoStack: Array<string> = [];
  const textModel: any = {
    language: language, isDisposed: false, onChange: () => { },
    getValue: () => value,
    setValue(text: string) {
      undoStack.length = 0;
      textModel.replace(text);
    },
    edit(text: string) {
      undoStack.push(value);
      textModel.replace(text);
    },
    undo() {
      if (undoStack.length > 0) textModel.replace(undoStack.pop());
    },
    replace(text: string) {
      value = text;
      if (text.indexOf("\n") > -1) eol = text.indexOf("\r\n") > -1 ? "\r\n" : "\n";
      textModel.onChange();
    },
    getEOL: () => eol,
    options: {},
    updateOptions(options: any) { Object.assign(textModel.options, options); },
    getLineCount: () => value.split("\n").length,
    getLineMaxColumn: (line: number) => value.split("\n")[line - 1].length + 1,
    dispose() { textModel.isDisposed = true; },
  };
  return textModel;
}
function createEditorMock(options: any): any {
  const textModel = options.model;
  // Monaco resets the model indentation from the editor options, guessing it from the text unless detectIndentation is false
  textModel.updateOptions(options.detectIndentation === false ? { tabSize: options.tabSize, insertSpaces: options.insertSpaces } : { tabSize: 4, insertSpaces: true });
  const editor: any = {
    options: options, position: undefined, revealed: undefined, viewState: undefined, isDisposed: false, focusCount: 0,
    getValue: () => textModel.getValue(),
    setValue: (text: string) => textModel.setValue(text),
    formatting: undefined,
    getAction(id: string) {
      expect(id).toBe("editor.action.formatDocument");
      return {
        run() {
          editor.formatting = Promise.resolve().then(() => {
            const formatted = JSON.stringify(JSON.parse(textModel.getValue()), null, textModel.options.tabSize);
            if (formatted !== textModel.getValue()) textModel.edit(formatted);
          });
          return editor.formatting;
        }
      };
    },
    getModel: () => textModel,
    onDidChangeModelContent(handler: () => void) {
      textModel.onChange = handler;
      return { dispose() { textModel.onChange = () => { }; } };
    },
    focus() { editor.focusCount++; },
    setPosition(pos: any) { editor.position = pos; },
    revealPositionInCenterIfOutsideViewport(pos: any) { editor.revealed = pos; },
    saveViewState: () => ({ position: editor.position }),
    restoreViewState(state: any) { editor.viewState = state; },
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

test("Monaco: the undo history, the cursor and the scroll survive a tab switch", async () => {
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
  await monaco.instance.formatting;
  const editor = monaco.instance;
  expect(editor).not.toBe(firstEditor);
  expect(editor.getModel()).toBe(textModel);
  expect(editor.viewState).toEqual({ position: { lineNumber: 3, column: 5 } });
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

test("Monaco: the format action runs the document formatting of Monaco", async () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  const compact = "{\"elements\":[{\"type\":\"text\",\"name\":\"q2\"}]}";
  textModel.edit(compact);
  expect(model.isJSONChanged).toBeTruthy();
  creator.getActionBarItem("svc-json-format").action();
  await monaco.instance.formatting;
  expect(model.text).toBe(JSON.stringify(JSON.parse(compact), null, 2));
  expect(model.isJSONChanged).toBeTruthy();
});

test("Monaco: the editor indents by settings.jsonEditor.indentation", () => {
  const indentation = settings.jsonEditor.indentation;
  settings.jsonEditor.indentation = 4;
  try {
    const creator = new CreatorTester();
    creator.activeTab = "json";
    (<MonacoJsonEditorModel>(<TabJsonEditorMonacoPlugin>creator.getPlugin("json")).model).init(document.createElement("div"));
    expect(monaco.instance.options).toMatchObject({ tabSize: 4, insertSpaces: true, detectIndentation: false });
  } finally {
    settings.jsonEditor.indentation = indentation;
  }
});

test("Monaco: the text is formatted when the tab is opened again", async () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  const compact = "{\"elements\":[{\"type\":\"text\",\"name\":\"q2\"}]}";
  textModel.edit(compact);
  creator.activeTab = "designer";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q2"]);

  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  expect(monaco.instance.getModel()).toBe(textModel);
  await monaco.instance.formatting;
  expect(model.text).toBe(JSON.stringify(JSON.parse(compact), null, 2));
  expect(model.isJSONChanged).toBeFalsy();
  expect(model.hasErrors).toBeFalsy();
});

// the document formatting waits for the JSON worker; the user may type meanwhile
test("Monaco: a keystroke made while the text is formatted reaches the survey", async () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  creator.activeTab = "designer";
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  textModel.edit(textModel.getValue().replace("q1", "q3"));
  expect(model.isJSONChanged).toBeTruthy();
  await monaco.instance.formatting;
  creator.activeTab = "designer";
  expect(creator.survey.getAllQuestions().map(q => q.name)).toEqual(["q3"]);
});

test("Monaco: the white space typed while the text is formatted is no edit", async () => {
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>(<TabJsonEditorMonacoPlugin>creator.getPlugin("json")).model;
  model.init(document.createElement("div"));
  const textModel = monaco.instance.getModel();
  creator.getActionBarItem("svc-json-format").action();
  // a space after the opening brace
  textModel.edit("{ " + textModel.getValue().substring(1));
  expect(model.isJSONChanged).toBeFalsy();
  await monaco.instance.formatting;
  expect(model.isJSONChanged).toBeFalsy();
});

test("Monaco: a build without the format action opens the tab again and leaves the text to the format action as it is", () => {
  const create = monaco.editor.create;
  monaco.editor.create = (element: HTMLElement, options: any) => {
    const editor = create(element, options);
    editor.getAction = () => null;
    return editor;
  };
  const creator = new CreatorTester();
  creator.JSON = { elements: [{ type: "text", name: "q1" }] };
  creator.activeTab = "json";
  const plugin = <TabJsonEditorMonacoPlugin>creator.getPlugin("json");
  (<MonacoJsonEditorModel>plugin.model).init(document.createElement("div"));
  const compact = "{\"elements\":[{\"type\":\"text\",\"name\":\"q2\"}]}";
  monaco.instance.getModel().edit(compact);
  creator.activeTab = "designer";
  creator.activeTab = "json";
  const model = <MonacoJsonEditorModel>plugin.model;
  model.init(document.createElement("div"));
  expect(model.text).toBe(compact);
  expect(model.hasErrors).toBeFalsy();
  creator.getActionBarItem("svc-json-format").action();
  expect(model.text).toBe(compact);
  expect(model.isJSONChanged).toBeFalsy();
});
