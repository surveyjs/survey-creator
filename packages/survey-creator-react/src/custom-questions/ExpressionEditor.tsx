import * as React from "react";
import { Action, ListModel } from "survey-core";
import { IExpressionEditTextUpdatedEvent, IExpressionSuggestion, QuestionExpressionEditModel } from "survey-creator-core";
import {
  List, Popup, ReactElementFactory, ReactQuestionFactory, SurveyActionBar, SurveyElementBase, SurveyQuestionElementBase
} from "survey-react-ui";

interface IExpressionEditorMirrorProps {
  question: QuestionExpressionEditModel;
  mirrorRef: React.RefObject<HTMLDivElement>;
  onRendered: () => void;
}

// The layer behind the textarea: token colors, problem underlines and the caret marker
export class ExpressionEditorMirror extends SurveyElementBase<IExpressionEditorMirrorProps, any> {
  protected get question(): QuestionExpressionEditModel {
    return this.props.question;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.props.onRendered();
  }
  componentDidUpdate(prevProps: any, prevState: any): void {
    super.componentDidUpdate(prevProps, prevState);
    this.props.onRendered();
  }
  protected renderElement(): React.JSX.Element {
    const question = this.question;
    // the text is not a reactive property of the engine: editorText follows it
    question.editorText;
    const segments = question.getMirrorSegments();
    return (
      <div className="svc-expression-editor__mirror" ref={this.props.mirrorRef} aria-hidden="true">
        {segments.map((segment, index) => {
          if (segment.isCaret) return <span key={index} className={segment.cssClass}></span>;
          return (
            <span key={index} className={segment.cssClass} data-problem-index={segment.problemIndex}>{segment.text}</span>
          );
        })}
      </div>
    );
  }
}

export class SurveyQuestionExpressionEdit extends SurveyQuestionElementBase {
  private textareaRef: React.RefObject<HTMLTextAreaElement> = React.createRef();
  private mirrorRef: React.RefObject<HTMLDivElement> = React.createRef();
  private anchorRef: React.RefObject<HTMLDivElement> = React.createRef();
  private problemRef: React.RefObject<HTMLDivElement> = React.createRef();
  private resizeObserver: ResizeObserver;
  private resizeFrame: number;
  private initialValue: string;

  constructor(props: any) {
    super(props);
    const editor = this.question.ensureEditor();
    this.initialValue = !!editor ? editor.text : "";
  }
  protected get question(): QuestionExpressionEditModel {
    return this.questionBase as QuestionExpressionEditModel;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.question.onEditorTextUpdated.add(this.onTextUpdated);
    const textarea = this.textareaRef.current;
    if (!textarea) return;
    this.question.updateMirror(textarea, this.mirrorRef.current);
    this.fitHeight();
    if (typeof ResizeObserver !== "undefined") {
      // a new width wraps the text again: the height and the mirror follow. In the next frame: a new
      // height inside the callback would make the browser report a ResizeObserver loop
      this.resizeObserver = new ResizeObserver(() => {
        if (this.resizeFrame !== undefined) return;
        this.resizeFrame = requestAnimationFrame(() => {
          this.resizeFrame = undefined;
          if (!this.textareaRef.current) return;
          this.question.updateMirror(this.textareaRef.current, this.mirrorRef.current);
          this.fitHeight();
          this.updateAnchors();
        });
      });
      this.resizeObserver.observe(textarea);
    }
  }
  componentDidUpdate(prevProps: any, prevState: any): void {
    super.componentDidUpdate(prevProps, prevState);
    this.updateAnchors();
  }
  componentWillUnmount(): void {
    super.componentWillUnmount();
    this.question.onEditorTextUpdated.remove(this.onTextUpdated);
    this.question.onEditorRemoved();
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    if (this.resizeFrame !== undefined) cancelAnimationFrame(this.resizeFrame);
    this.resizeFrame = undefined;
  }
  private onTextUpdated = (_: QuestionExpressionEditModel, options: IExpressionEditTextUpdatedEvent): void => {
    const textarea = this.textareaRef.current;
    if (!textarea) return;
    if (textarea.value !== options.text) textarea.value = options.text;
    if (options.focus) {
      textarea.focus();
      textarea.setSelectionRange(options.selectionStart, options.selectionEnd);
    }
    this.fitHeight();
  };
  private fitHeight(): void {
    this.question.fitHeight(this.textareaRef.current);
    this.question.syncMirrorScroll(this.textareaRef.current, this.mirrorRef.current);
  }
  // the mirror is rendered: the suggestions, the signature hint and the problem follow the text
  private onMirrorRendered = (): void => {
    this.question.syncMirrorScroll(this.textareaRef.current, this.mirrorRef.current);
    this.updateAnchors();
  };
  private updateAnchors(): void {
    this.question.updateCaretAnchor(this.mirrorRef.current, this.anchorRef.current);
    this.question.updateProblemAnchor(this.mirrorRef.current, this.problemRef.current);
  }
  private onInput = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    this.question.onInput(event);
    this.fitHeight();
  };
  private onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    this.question.onEditorKeyDown(event);
  };
  private onCaretChanged = (): void => {
    const textarea = this.textareaRef.current;
    if (!textarea) return;
    this.question.onEditorCaretChanged(textarea.selectionStart, textarea.selectionEnd);
  };
  private onScroll = (): void => {
    this.question.syncMirrorScroll(this.textareaRef.current, this.mirrorRef.current);
    this.updateAnchors();
  };
  private onMouseMove = (event: React.MouseEvent<HTMLDivElement>): void => {
    const problem = this.problemRef.current;
    // the pointer went from the underline to the message: keep it open
    if (!!problem && problem.contains(event.target as Node)) return;
    this.question.updateHoveredProblem(this.mirrorRef.current, event.clientX, event.clientY);
  };
  private onMouseLeave = (): void => {
    this.question.hoveredProblemIndex = -1;
  };
  private onProblemBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.question.onProblemBlur(event);
  };
  // a click in a popup must not take the focus from the textarea
  private preventFocusLoss = (event: React.MouseEvent): void => {
    event.preventDefault();
  };
  // A click on a toolbar button keeps the focus in the textarea, so the textarea doesn't lose it (and commit
  // and validate the text) before the list opens; the list takes it then and gives it back on Esc. A list
  // is drawn inside the toolbar: a click in it (its search box, a row) keeps its default.
  private onToolbarMouseDown = (event: React.MouseEvent): void => {
    const target = event.target as HTMLElement;
    if (!target || typeof target.closest !== "function" || !target.closest(".sv-popup")) event.preventDefault();
  };

  protected renderElement(): React.JSX.Element {
    const question = this.question;
    const editor = question.editor;
    // no property grid owner: a plain textarea
    if (!editor) return ReactElementFactory.Instance.createElement("sv-text-area", { viewModel: question.textAreaModel });
    const textAreaModel = question.textAreaModel;
    const classes = textAreaModel.getCssClasses();
    const rootClass = classes.root + " svc-expression-editor" + (question.hasToolbar ? " svc-expression-editor--with-toolbar" : "");
    return (
      <div className={rootClass} onMouseMove={this.onMouseMove} onMouseLeave={this.onMouseLeave}>
        <div className="svc-expression-editor__field">
          <ExpressionEditorMirror question={question} mirrorRef={this.mirrorRef} onRendered={this.onMirrorRendered}></ExpressionEditorMirror>
          <textarea
            id={textAreaModel.id}
            ref={this.textareaRef}
            className={classes.control + " svc-expression-editor__input"}
            disabled={textAreaModel.isDisabledAttr}
            readOnly={textAreaModel.isReadOnlyAttr}
            rows={textAreaModel.rows}
            placeholder={textAreaModel.placeholder}
            maxLength={textAreaModel.maxLength}
            defaultValue={this.initialValue}
            spellCheck={false}
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={question.ariaExpanded}
            aria-controls={question.suggestionsListId}
            aria-activedescendant={question.ariaActiveDescendant}
            aria-required={textAreaModel.ariaRequired}
            aria-label={textAreaModel.ariaLabel}
            aria-labelledby={textAreaModel.ariaLabelledBy}
            aria-describedby={question.editorAriaDescribedBy}
            aria-invalid={textAreaModel.ariaInvalid}
            aria-errormessage={textAreaModel.ariaErrormessage}
            onChange={this.onInput}
            onKeyDown={this.onKeyDown}
            onKeyUp={this.onCaretChanged}
            onMouseUp={this.onCaretChanged}
            onSelect={this.onCaretChanged}
            onFocus={(event) => textAreaModel.onTextAreaFocus(event)}
            onBlur={(event) => textAreaModel.onTextAreaBlur(event)}
            onScroll={this.onScroll}
          />
          <div className="svc-expression-editor__anchor" ref={this.anchorRef} onMouseDown={this.preventFocusLoss}>
            {this.renderSignatureHint()}
            <div className="svc-expression-editor__popup-target">
              <Popup model={editor.suggestionsPopup}></Popup>
            </div>
          </div>
          {this.renderProblem()}
        </div>
        {question.hasToolbar ?
          <div className="svc-expression-editor__toolbar" onMouseDown={this.onToolbarMouseDown}>
            <SurveyActionBar model={editor.toolbar}></SurveyActionBar>
          </div> : null}
      </div>
    );
  }
  protected renderSignatureHint(): React.JSX.Element | null {
    const hint = this.question.signatureHint;
    if (!hint) return null;
    return (
      <div className="svc-expression-editor__signature" id={this.question.signatureHintId} role="tooltip" title={hint.description}>
        {hint.parts.map((part, index) =>
          part.isCurrent ? <span key={index} className="svc-expression-editor__signature-current">{part.text}</span> : <span key={index}>{part.text}</span>
        )}
      </div>
    );
  }
  protected renderProblem(): React.JSX.Element | null {
    const question = this.question;
    const problem = question.activeProblem;
    if (!problem) return null;
    return (
      <div className="svc-expression-editor__problem-popup" id={question.problemId} ref={this.problemRef} role="group"
        onMouseDown={this.preventFocusLoss} onBlur={this.onProblemBlur}>
        <div className="svc-expression-editor__problem-message">{problem.message}</div>
        {question.activeProblemFixes.map((fix, index) =>
          <button key={index} type="button" className="svc-expression-editor__fix" onClick={() => question.applyFix(fix)}>{fix.title}</button>
        )}
      </div>
    );
  }
}

interface ISuggestionProps {
  model: ListModel;
  item: Action;
}

// A row of the suggestions: the title, with the detail (a signature or a value) dimmed after it
export class ExpressionEditorSuggestion extends SurveyElementBase<ISuggestionProps, any> {
  protected renderElement(): React.JSX.Element | null {
    const item = this.props.item;
    if (!item) return null;
    const suggestion: IExpressionSuggestion = item.data;
    const detail = !!suggestion ? suggestion.detail : undefined;
    return (
      <span className="svc-expression-editor__suggestion">
        <span className="svc-expression-editor__suggestion-title">{item.title}</span>
        {!!detail ? <span className="svc-expression-editor__suggestion-detail">{detail}</span> : null}
      </span>
    );
  }
}

interface ISuggestionsProps {
  model: ListModel;
  question: QuestionExpressionEditModel;
}

// The list, the focused row's description and a function's parameters under it, and the expression's result
export class ExpressionEditorSuggestions extends SurveyElementBase<ISuggestionsProps, any> {
  protected renderElement(): React.JSX.Element {
    const list = this.props.model;
    const focused = list.focusedItem;
    const suggestion: IExpressionSuggestion = !!focused ? focused.data : undefined;
    const description = !!suggestion ? suggestion.description : undefined;
    const parameters = !!suggestion ? suggestion.parameters : undefined;
    const result = this.props.question?.editor?.resultText;
    return (
      <>
        <List model={list}></List>
        {!!description ? <div className="svc-expression-editor__suggestion-description">{description}</div> : null}
        {!!parameters ? <div className="svc-expression-editor__suggestion-parameters">
          {parameters.map(p =>
            <div key={p.name} className="svc-expression-editor__suggestion-parameter">
              <span className="svc-expression-editor__suggestion-parameter-name">{p.name}</span>
              {": " + p.description}
            </div>
          )}
        </div> : null}
        {!!result ? <div className="svc-expression-editor__result">{result}</div> : null}
      </>
    );
  }
}

ReactElementFactory.Instance.registerElement("svc-expression-editor-suggestion", (props) => {
  return React.createElement(ExpressionEditorSuggestion, props);
});
ReactElementFactory.Instance.registerElement("svc-expression-editor-suggestions", (props) => {
  return React.createElement(ExpressionEditorSuggestions, props);
});
ReactQuestionFactory.Instance.registerQuestion("expressionedit", (props) => {
  return React.createElement(SurveyQuestionExpressionEdit, props);
});
