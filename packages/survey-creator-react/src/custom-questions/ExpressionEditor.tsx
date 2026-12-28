import * as React from "react";
import { Action, Base, ListModel } from "survey-core";
import {
  ExpressionFunctionDetails, ExpressionPickerModel, IExpressionEditTextUpdatedEvent, IExpressionFunctionDescription, IExpressionSuggestion,
  QuestionExpressionEditModel
} from "survey-creator-core";
import {
  List, Popup, ReactElementFactory, ReactQuestionFactory, SurveyActionBar, SurveyElementBase, SurveyQuestionElementBase, SvgIcon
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
    const segments = this.question.getMirrorSegments();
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
  // The base class renders a question only with a creator. This editor uses none: the designer's banner renders it
  // with no creator.
  protected canRender(): boolean {
    return !!this.questionBase;
  }
  componentDidMount(): void {
    super.componentDidMount();
    this.question.onEditorTextUpdated.add(this.onTextUpdated);
    const textarea = this.textareaRef.current;
    if (!textarea) return;
    // StrictMode mounts the component again over the focused textarea: the model reads the focus back
    this.question.onEditorMounted(textarea);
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
    this.question.fitToolbarRow(this.textareaRef.current, this.mirrorRef.current);
    this.question.syncMirrorScroll(this.textareaRef.current, this.mirrorRef.current);
  }
  // the mirror is rendered: the suggestions, the signature hint and the problem follow the text
  private onMirrorRendered = (): void => {
    this.question.syncMirrorScroll(this.textareaRef.current, this.mirrorRef.current);
    this.updateAnchors();
  };
  private updateAnchors(): void {
    this.question.fitToolbarRow(this.textareaRef.current, this.mirrorRef.current);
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
  // a click on a toolbar button keeps the focus in the textarea; a click in its picker keeps its default
  private onToolbarMouseDown = (event: React.MouseEvent): void => {
    this.question.onToolbarMouseDown(event);
  };

  protected renderElement(): React.JSX.Element {
    const question = this.question;
    const editor = question.editor;
    // no property grid owner: a plain textarea
    if (!editor) return ReactElementFactory.Instance.createElement("sv-text-area", { viewModel: question.textAreaModel });
    const textAreaModel = question.textAreaModel;
    const classes = textAreaModel.getCssClasses();
    const rootClass = question.editorRootClass;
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
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-controls={question.ariaControls}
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

// A row of the suggestions: a function's or an operator's icon, the title, with the detail (a signature or a value)
// dimmed after it
export class ExpressionEditorSuggestion extends SurveyElementBase<ISuggestionProps, any> {
  protected renderElement(): React.JSX.Element | null {
    const item = this.props.item;
    if (!item) return null;
    const suggestion: IExpressionSuggestion = item.data;
    const detail = !!suggestion ? suggestion.detail : undefined;
    const iconName = !!suggestion ? suggestion.iconName : undefined;
    return (
      <span className="svc-expression-editor__suggestion">
        {!!iconName ? <SvgIcon className="svc-expression-editor__suggestion-icon" iconName={iconName} size={"auto"}></SvgIcon> : null}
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

interface IFunctionDescriptionProps {
  description: IExpressionFunctionDescription;
  details: ExpressionFunctionDetails;
}

// A function's details under the suggestions and in the function picker: its description, and its signature,
// parameters and result once the toggle shows them (without a description: its signature, with no toggle)
export class ExpressionFunctionDescription extends SurveyElementBase<IFunctionDescriptionProps, any> {
  protected getStateElement(): Base {
    return this.props.details;
  }
  protected renderElement(): React.JSX.Element | null {
    const details = this.props.details;
    const view = details.getView(this.props.description);
    if (!view) return null;
    return (
      <div className="svc-expression-editor__function">
        {!!view.signature ? <div className="svc-expression-editor__function-signature">{view.signature}</div> : null}
        {!!view.description ? <div className="svc-expression-editor__function-description">{view.description}</div> : null}
        {view.parameters.length > 0 ? <div className="svc-expression-editor__function-parameters">
          {view.parameters.map((p, index) =>
            <div key={index} className="svc-expression-editor__function-parameter">
              <span className="svc-expression-editor__function-parameter-name">{p.text}</span>
              {!!p.description ? <span className="svc-expression-editor__function-parameter-description">{p.description}</span> : null}
            </div>
          )}
        </div> : null}
        {!!view.resultText ? <div className="svc-expression-editor__function-result">{view.resultText}</div> : null}
        {details.canToggle(this.props.description) ? <div className="svc-expression-editor__function-actions">
          {ReactElementFactory.Instance.createElement("sv-action-bar-item", { item: details.toggleAction })}
        </div> : null}
      </div>
    );
  }
}

// The list and the focused row's details: a function's description, an operator's
export class ExpressionEditorSuggestions extends SurveyElementBase<ISuggestionsProps, any> {
  protected renderElement(): React.JSX.Element {
    const list = this.props.model;
    const focused = list.focusedItem;
    const suggestion: IExpressionSuggestion = !!focused ? focused.data : undefined;
    const functionDescription = !!suggestion ? suggestion.functionDescription : undefined;
    const description = !!suggestion ? suggestion.description : undefined;
    const editor = this.props.question?.editor;
    return (
      <>
        <List model={list}></List>
        {!!functionDescription && !!editor ? <div className="svc-expression-editor__suggestion-details">
          <ExpressionFunctionDescription description={functionDescription} details={editor.functionDetails}></ExpressionFunctionDescription>
        </div> : null}
        {!functionDescription && !!description ? <div className="svc-expression-editor__suggestion-description">{description}</div> : null}
      </>
    );
  }
}

interface IPickerProps {
  model: ExpressionPickerModel;
}

// A toolbar button's picker: the search box, the list, the highlighted row's details and Cancel / Apply
export class ExpressionEditorPicker extends SurveyElementBase<IPickerProps, any> {
  protected get picker(): ExpressionPickerModel {
    return this.props.model;
  }
  protected getStateElement(): Base {
    return this.picker;
  }
  private onSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.picker.filterText = event.target.value;
  };
  private onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (!this.picker.onSearchKeyDown(event)) return;
    event.preventDefault();
    // the popup closes on Esc too: the picker has closed it already
    event.stopPropagation();
  };
  private onMouseDown = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.picker.onMouseDown(event);
  };
  private onDoubleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.picker.onDoubleClick(event);
  };
  protected renderElement(): React.JSX.Element {
    const picker = this.picker;
    const functionDescription = picker.functionDescription;
    const locVariableTitle = picker.locVariableTitle;
    return (
      <div
        className={"svc-expression-editor__picker svc-expression-editor__picker--" + picker.kind}
        onMouseDown={this.onMouseDown}
        onDoubleClick={this.onDoubleClick}
      >
        <div className="svc-expression-editor__picker-search">
          <input
            type="text"
            className="svc-expression-editor__picker-search-input"
            value={picker.filterText}
            placeholder={picker.searchPlaceholder}
            aria-label={picker.title}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={picker.listId}
            aria-activedescendant={picker.activeDescendant}
            autoComplete="off"
            spellCheck={false}
            onChange={this.onSearchChange}
            onKeyDown={this.onSearchKeyDown}
          />
        </div>
        {/* the scrollers are no Tab stops: the search box drives the list, and Tab goes to the buttons */}
        <div className="svc-expression-editor__picker-list" tabIndex={-1}>
          <List model={picker.list}></List>
        </div>
        {!!functionDescription ? <div className="svc-expression-editor__picker-details" tabIndex={-1}>
          <ExpressionFunctionDescription description={functionDescription} details={picker.functionDetails}></ExpressionFunctionDescription>
        </div> : null}
        {!functionDescription && !!locVariableTitle ? <div className="svc-expression-editor__picker-details" tabIndex={-1}>
          {/* the title as the designer shows it: through the survey's markdown */}
          <div className="svc-expression-editor__picker-title">{this.renderLocString(locVariableTitle)}</div>
        </div> : null}
        <div className="svc-expression-editor__picker-footer">
          <SurveyActionBar model={picker.footer}></SurveyActionBar>
        </div>
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement("svc-expression-editor-suggestion", (props) => {
  return React.createElement(ExpressionEditorSuggestion, props);
});
ReactElementFactory.Instance.registerElement("svc-expression-editor-suggestions", (props) => {
  return React.createElement(ExpressionEditorSuggestions, props);
});
ReactElementFactory.Instance.registerElement("svc-expression-editor-picker", (props) => {
  return React.createElement(ExpressionEditorPicker, props);
});
// The component sets up its question once (the engine, the textarea's text, the handlers): a new question
// mounts a new component. Question ids are counted per survey, so the next property grid's question has the
// id of the last one, and React would reuse this component for it.
ReactQuestionFactory.Instance.registerQuestion("expressionedit", (props: any) => {
  return React.createElement(SurveyQuestionExpressionEdit, { ...props, key: props.question?.uniqueId });
});
