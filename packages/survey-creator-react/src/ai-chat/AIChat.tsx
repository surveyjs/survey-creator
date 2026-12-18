import * as React from "react";
import { Base } from "survey-core";
import type { AIChatModel, AIChatPanelModel, IAIChatMessage, IAIChatOption } from "survey-creator-core/ai";
import { SvgIcon } from "survey-react-ui";
import { ReactElementFactory, SurveyElementBase } from "survey-react-ui";

interface IAIChatProps {
  model: AIChatModel;
}

// Renders AIChatModel (survey-creator-core). All behavior is in the model.
export class AIChatComponent extends SurveyElementBase<IAIChatProps, any> {
  private inputRef = React.createRef<HTMLTextAreaElement>();
  private listRef = React.createRef<HTMLDivElement>();
  private acceptRef = React.createRef<HTMLButtonElement>();
  private firstOptionRef = React.createRef<HTMLButtonElement>();
  private lastState: string;
  private lastCount = 0;
  get model(): AIChatModel {
    return this.props.model;
  }
  protected getStateElement(): Base {
    return this.model;
  }
  componentDidMount(): void {
    super.componentDidMount();
    setTimeout(() => this.inputRef.current?.focus(), 0);
  }
  componentDidUpdate(prevProps: any, prevState: any): void {
    super.componentDidUpdate(prevProps, prevState);
    const list = this.listRef.current;
    if (!!list && this.model.messages.length !== this.lastCount) list.scrollTop = list.scrollHeight;
    this.lastCount = this.model.messages.length;
    if (this.lastState !== this.model.state) {
      this.lastState = this.model.state;
      if (this.model.state === "proposal" && !!this.acceptRef.current && !this.acceptRef.current.disabled)this.acceptRef.current.focus();
      else if (this.model.state === "awaiting_choice" && !!this.firstOptionRef.current)this.firstOptionRef.current.focus();
      else if (this.model.state === "idle" || this.model.state === "error")this.inputRef.current?.focus();
    }
  }
  private onKeyDownWindow = (e: React.KeyboardEvent) => {
    // Esc while a request runs is Stop, not close (UX.md sec. 2.7)
    if (e.key === "Escape" && this.model.isBusy) {
      e.preventDefault();
      e.stopPropagation();
      this.model.stop();
    }
  };
  protected renderElement(): React.JSX.Element {
    const m = this.model;
    return (
      <div className="svc-ai-chat" onKeyDown={this.onKeyDownWindow}>
        <div className="svc-ai-chat__chip" title={m.chipText}>
          <span className="svc-ai-chat__chip-text">{m.chipText}</span>
          {m.canLeaveContext ?
            <button type="button" className="svc-ai-chat__chip-close" title={m.getText("leaveContext")} aria-label={m.getText("leaveContext")}
              onClick={() => m.leaveContext()}>
              <SvgIcon iconName={"icon-close_16x16"} size={"auto"}></SvgIcon>
            </button> : null}
          {m.isSurveyContext && !!m.focusElement ?
            <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link svc-ai-chat__chip-focus" disabled={m.isBusy}
              onClick={() => m.focusOnElement()}>{m.focusElementText}</button> : null}
        </div>
        {m.currentValue ? <div className="svc-ai-chat__current">{m.getText("contextCurrent")} <span className="svc-ai-chat__code">{m.currentValue}</span></div> : null}
        <div className="svc-ai-chat__messages" ref={this.listRef}>
          {!m.hasMessages ? this.renderExamples() : null}
          {m.messages.map(msg => this.renderMessage(msg))}
        </div>
        {this.renderStatus()}
        {this.renderInput()}
      </div>
    );
  }
  private renderExamples(): React.JSX.Element {
    const m = this.model;
    if (m.examples.length === 0) return null;
    return (
      <div className="svc-ai-chat__examples">
        <div className="svc-ai-chat__examples-title">{m.getText("tryTitle")}</div>
        {m.examples.map((ex, i) =>
          <button key={i} type="button" className="svc-ai-chat__example" disabled={m.isBusy} onClick={() => m.sendExample(ex)}>{ex}</button>
        )}
      </div>
    );
  }
  private renderMessage(msg: IAIChatMessage): React.JSX.Element {
    switch(msg.kind) {
      case "user": return <div key={msg.id} className="svc-ai-chat__bubble svc-ai-chat__bubble--user">{msg.text}</div>;
      case "reply": return this.renderReply(msg);
      case "ask": return this.renderAsk(msg);
      case "proposal": return this.renderProposal(msg);
      case "changes": return this.renderChanges(msg);
      case "error": return this.renderError(msg);
      default: return <div key={msg.id} className="svc-ai-chat__note">{msg.text}</div>;
    }
  }
  private renderReply(msg: IAIChatMessage): React.JSX.Element {
    const m = this.model;
    return (
      <div key={msg.id} className="svc-ai-chat__bubble svc-ai-chat__bubble--assistant">
        {msg.text}
        {msg.showApplyBeyond ?
          <div className="svc-ai-chat__actions">
            <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link" title={msg.applyBeyondText} disabled={m.isBusy}
              onClick={() => m.applyBeyond()}>{m.getText("applyBeyond")}</button>
          </div> : null}
      </div>
    );
  }
  private renderAsk(msg: IAIChatMessage): React.JSX.Element {
    const m = this.model;
    const isPending = !msg.answered && m.state === "awaiting_choice";
    return (
      <div key={msg.id} className="svc-ai-chat__bubble svc-ai-chat__bubble--assistant">
        {msg.text}
        <div className="svc-ai-chat__options">
          {(msg.options || []).map((o: IAIChatOption, i: number) =>
            <button key={o.id + i} type="button" className="svc-ai-chat__option" disabled={!isPending}
              ref={i === 0 && isPending ? this.firstOptionRef : undefined}
              onClick={() => m.chooseOption(msg, o)}
              onMouseEnter={() => m.highlightOption(o, true)} onMouseLeave={() => m.highlightOption(o, false)}
              onFocus={() => m.highlightOption(o, true)} onBlur={() => m.highlightOption(o, false)}>{o.label}</button>
          )}
        </div>
        {isPending ? <div className="svc-ai-chat__hint">{m.getText("askFreeText")}</div> : null}
      </div>
    );
  }
  private renderProposal(msg: IAIChatMessage): React.JSX.Element {
    const m = this.model;
    const p = msg.proposal;
    const isOpen = !p.closed && !p.stale && (m.state === "proposal");
    return (
      <div key={msg.id} className={"svc-ai-chat__card" + (p.closed ? " svc-ai-chat__card--closed" : "")}
        onMouseEnter={() => m.highlightTarget(true)} onMouseLeave={() => m.highlightTarget(false)}>
        {Array.isArray(p.rows) ? this.renderRows(p) : <>
          {p.current ? <div className="svc-ai-chat__row"><span className="svc-ai-chat__label">{m.getText("currentExpression")}</span><span className="svc-ai-chat__code">{p.current}</span></div> : null}
          <div className="svc-ai-chat__row"><span className="svc-ai-chat__label">{m.getText("newExpression")}</span><span className="svc-ai-chat__code">{p.value}</span></div>
          {p.displayText ? <div className="svc-ai-chat__row"><span className="svc-ai-chat__label">{m.getText("readsAs")}</span><span>{p.displayText}</span></div> : null}
        </>}
        {p.note ? <div className="svc-ai-chat__note">{p.note}</div> : null}
        {p.fixedAutomatically && !p.blocked ? <div className="svc-ai-chat__note">{m.getText("fixedAutomatically")}</div> : null}
        {p.findings.length > 0 ?
          <ul className="svc-ai-chat__findings">
            {p.findings.map((f, i) =>
              <li key={i} className={"svc-ai-chat__finding--" + f.severity}>
                {f.text}
                {f.fix && isOpen ? <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link" onClick={() => m.applyFix(f.fix)}>{f.fix.title + ": " + f.fix.expression}</button> : null}
              </li>
            )}
          </ul> : null}
        {p.blocked && !p.closed ? <div className="svc-ai-chat__note" role="alert">{m.getText(Array.isArray(p.rows) ? "blockedValue" : "blockedAfterRetries")}</div> : null}
        {p.stale ? <div className="svc-ai-chat__note" role="alert">{m.getText("stale")}</div> : null}
        {p.applied && Array.isArray(p.rows) ?
          <div className="svc-ai-chat__applied">
            <span>{m.getText("applied")}</span>
            <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link" onClick={() => m.revealApplied()}>{m.getText("showChange")}</button>
          </div> : null}
        {!p.closed ?
          <div className="svc-ai-chat__actions">
            {p.stale ? <button type="button" className="svc-ai-chat__button svc-ai-chat__button--primary" onClick={() => m.reviewAgain()}>{m.getText("reviewAgain")}</button> : null}
            {p.blocked && !p.stale && !Array.isArray(p.rows) ? <button type="button" className="svc-ai-chat__button" onClick={() => m.editInEditor()}>{m.getText("editInEditor")}</button> : null}
            {p.blocked && !p.stale ? <button type="button" className="svc-ai-chat__button" onClick={() => m.tryAgain()}>{m.getText("tryAgain")}</button> : null}
            <button type="button" className="svc-ai-chat__button" onClick={() => m.reject()}>{m.getText("reject")}</button>
            {!p.stale ? <button type="button" ref={this.acceptRef} className="svc-ai-chat__button svc-ai-chat__button--primary" disabled={p.blocked} onClick={() => m.accept()}>{m.getText("accept")}</button> : null}
          </div> : null}
      </div>
    );
  }
  // the property context's proposal: the changed parts of the value (unchanged ones folded), then the test answers
  private renderRows(p: any): React.JSX.Element {
    const m = this.model;
    const rows: Array<any> = p.rows || [];
    const changed = rows.filter(r => r.status !== "same");
    const same = rows.length - changed.length;
    const status = (s: string) => s === "added" ? m.getText("statusAdded") : s === "removed" ? m.getText("statusRemoved") : "";
    return (
      <div className="svc-ai-chat__diff">
        <div className="svc-ai-chat__label">{m.getText("proposalTitle")}</div>
        <table className="svc-ai-chat__diff-table">
          <tbody>
            {changed.map((r, i) =>
              <tr key={i} className={"svc-ai-chat__diff-row svc-ai-chat__diff-row--" + r.status}>
                <td className="svc-ai-chat__diff-label">{r.label}{status(r.status) ? <span className="svc-ai-chat__diff-status">{status(r.status)}</span> : null}</td>
                <td className="svc-ai-chat__diff-before">{r.before}</td>
                <td className="svc-ai-chat__diff-after">{r.after}</td>
              </tr>
            )}
          </tbody>
        </table>
        {same > 0 ? <div className="svc-ai-chat__hint">{m.getText("proposalUnchanged").replace("{0}", String(same))}</div> : null}
        {Array.isArray(p.samples) && p.samples.length > 0 ?
          <div className="svc-ai-chat__samples">
            <div className="svc-ai-chat__label">{m.getText("proposalTests")}</div>
            <ul>
              {p.samples.map((t: any, i: number) =>
                <li key={i} className={"svc-ai-chat__sample svc-ai-chat__sample--" + (t.ok ? "ok" : "fail")}>
                  <span className="svc-ai-chat__code">{t.input}</span>
                  {t.output && t.output !== t.input ? <span className="svc-ai-chat__sample-output">{" " + String.fromCharCode(8594) + " " + t.output}</span> : null}
                  <span className="svc-ai-chat__sample-result">{" " + (t.actual === "valid" ? m.getText("testPassed") : m.getText("testFailed")) +
                    (t.ok ? "" : " (" + (t.expected === "valid" ? m.getText("testExpectedValid") : m.getText("testExpectedInvalid")) + ")")}</span>
                  {t.message ? <span className="svc-ai-chat__sample-message">{": \"" + t.message + "\""}</span> : null}
                </li>
              )}
            </ul>
          </div> : null}
      </div>
    );
  }
  private expandedChanges: { [id: number]: boolean } = {};
  private renderChanges(msg: IAIChatMessage): React.JSX.Element {
    const m = this.model;
    const c = msg.changes;
    // a long list (a translation) shows its first items and a toggle
    const max = 6;
    const expanded = !!this.expandedChanges[msg.id];
    const items = expanded || c.items.length <= max + 1 ? c.items : c.items.slice(0, max);
    const isOpen = !c.undone && !c.kept && !c.stale;
    return (
      <div key={msg.id} className={"svc-ai-chat__card svc-ai-chat__changes" + (c.undone ? " svc-ai-chat__card--closed" : "")}>
        {msg.text ? <div className="svc-ai-chat__changes-text">{msg.text}</div> : null}
        <div className="svc-ai-chat__label">{m.getText("changesTitle")}</div>
        <ul className="svc-ai-chat__change-list">
          {items.map((item, i) =>
            <li key={i} className={"svc-ai-chat__change svc-ai-chat__change--" + item.op}
              onMouseEnter={() => m.highlightChange(item, true)} onMouseLeave={() => m.highlightChange(item, false)}
              onClick={() => m.selectChange(item)}>{item.text}</li>
          )}
        </ul>
        {items.length < c.items.length ?
          <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link svc-ai-chat__changes-more"
            onClick={() => { this.expandedChanges[msg.id] = true; this.forceUpdate(); }}>{m.getText("changesMore").replace("{0}", String(c.items.length - items.length))}</button> : null}
        {c.undone ? <div className="svc-ai-chat__note">{m.getText("changesUndone")}</div> : null}
        {c.stale ? <div className="svc-ai-chat__note" role="alert">{m.getText("changesStale")}</div> : null}
        {isOpen ?
          <div className="svc-ai-chat__actions">
            <button type="button" className="svc-ai-chat__button" disabled={m.isBusy} onClick={() => m.undoChanges(msg)}>{m.getText("undo")}</button>
            <button type="button" className="svc-ai-chat__button svc-ai-chat__button--primary" onClick={() => m.keepChanges(msg)}>{m.getText("keep")}</button>
          </div> : null}
      </div>
    );
  }
  private renderError(msg: IAIChatMessage): React.JSX.Element {
    const m = this.model;
    const isLast = m.messages[m.messages.length - 1] === msg;
    const retryText = msg.error.code === "RATE_LIMITED" && m.rateLimitSeconds > 0 ? m.getText("tryAgain") + " (" + m.rateLimitSeconds + ")" : m.getText("tryAgain");
    return (
      <div key={msg.id} className="svc-ai-chat__bubble svc-ai-chat__bubble--error" role="alert">
        {msg.text}
        {isLast ?
          <div className="svc-ai-chat__actions">
            {msg.error.canRetry ? <button type="button" className="svc-ai-chat__button" disabled={m.rateLimitSeconds > 0} onClick={() => m.tryAgain()}>{retryText}</button> : null}
            {msg.error.canRestart ? <button type="button" className="svc-ai-chat__button" onClick={() => m.newConversation()}>{m.getText("newConversation")}</button> : null}
          </div> : null}
      </div>
    );
  }
  private renderStatus(): React.JSX.Element {
    const m = this.model;
    return (
      <div className="svc-ai-chat__status">
        <span role="status" aria-live="polite">
          {m.isBusy ? <span className="svc-ai-chat__spinner" aria-hidden="true"></span> : null}
          {m.statusText}
        </span>
        {m.isBusy ? <button type="button" className="svc-ai-chat__button" onClick={() => m.stop()}>{m.getText("stop")}</button> :
          m.hasMessages ? <button type="button" className="svc-ai-chat__button svc-ai-chat__button--link" onClick={() => m.newConversation()}>{m.getText("newConversation")}</button> : null}
      </div>
    );
  }
  private renderInput(): React.JSX.Element {
    const m = this.model;
    return (
      <div className="svc-ai-chat__input">
        <textarea ref={this.inputRef} rows={2} value={m.inputText} placeholder={m.placeholder} aria-label={m.placeholder}
          onChange={e => { m.inputText = e.target.value; }}
          onKeyDown={e => m.onInputKeyDown(e)} />
        <button type="button" className="svc-ai-chat__button svc-ai-chat__button--primary" disabled={!m.canSend} onClick={() => m.send()}>{m.getText("send")}</button>
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement("svc-ai-chat", (props: any) => {
  return React.createElement(AIChatComponent, props);
});

// The docked survey assistant (AIChatPanelModel): header + the chat window, next to the designer.
export class AIChatPanelComponent extends SurveyElementBase<{ model: AIChatPanelModel }, any> {
  get panel(): AIChatPanelModel {
    return this.props.model;
  }
  protected getStateElement(): Base {
    return this.panel;
  }
  protected renderElement(): React.JSX.Element {
    const p = this.panel;
    if (!p.isShown || !p.chat) return null;
    return (
      <div className="svc-ai-chat-panel" role="complementary" aria-label={p.title}>
        <div className="svc-ai-chat-panel__header">
          <SvgIcon iconName={"icon-ai-24x24"} size={"auto"} className="svc-ai-chat-panel__icon"></SvgIcon>
          <span className="svc-ai-chat-panel__title">{p.title}</span>
          <button type="button" className="svc-ai-chat-panel__close" title={p.closeText} aria-label={p.closeText} onClick={() => p.close()}>
            <SvgIcon iconName={"icon-close_16x16"} size={"auto"}></SvgIcon>
          </button>
        </div>
        <div className="svc-ai-chat-panel__body">
          <AIChatComponent key={p.chat.chatId} model={p.chat} />
        </div>
      </div>
    );
  }
}

ReactElementFactory.Instance.registerElement("svc-ai-chat-panel", (props: any) => {
  return React.createElement(AIChatPanelComponent, props);
});
