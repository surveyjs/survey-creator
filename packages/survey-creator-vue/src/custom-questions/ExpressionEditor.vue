<template>
  <SvComponent v-if="!question.editor" :is="'sv-text-area'" :model="question.textAreaModel"></SvComponent>
  <div v-else :class="rootClass" @mousemove="onMouseMove" @mouseleave="onMouseLeave">
    <div class="svc-expression-editor__field">
      <ExpressionEditorMirror :question="question" @rendered="onMirrorRendered"></ExpressionEditorMirror>
      <textarea
        ref="textareaRef"
        :id="textAreaModel.id"
        :class="textAreaModel.getCssClasses().control + ' svc-expression-editor__input'"
        :disabled="textAreaModel.isDisabledAttr"
        :readonly="textAreaModel.isReadOnlyAttr"
        :rows="textAreaModel.rows"
        :placeholder="textAreaModel.placeholder"
        :maxlength="textAreaModel.maxLength"
        spellcheck="false"
        autocomplete="off"
        role="combobox"
        aria-autocomplete="list"
        :aria-expanded="question.ariaExpanded"
        :aria-controls="question.suggestionsListId"
        :aria-activedescendant="question.ariaActiveDescendant"
        :aria-required="textAreaModel.ariaRequired"
        :aria-label="textAreaModel.ariaLabel"
        :aria-labelledby="textAreaModel.ariaLabelledBy"
        :aria-describedby="question.editorAriaDescribedBy"
        :aria-invalid="textAreaModel.ariaInvalid"
        :aria-errormessage="textAreaModel.ariaErrormessage"
        @input="onInput"
        @keydown="onKeyDown"
        @keyup="onCaretChanged"
        @mouseup="onCaretChanged"
        @select="onCaretChanged"
        @focus="(event) => textAreaModel.onTextAreaFocus(event)"
        @blur="(event) => textAreaModel.onTextAreaBlur(event)"
        @scroll="onScroll"
      ></textarea>
      <div class="svc-expression-editor__anchor" ref="anchorRef" @mousedown="preventFocusLoss">
        <div
          v-if="question.signatureHint"
          class="svc-expression-editor__signature"
          :id="question.signatureHintId"
          role="tooltip"
          :title="question.signatureHint.description"
        >
          <template v-for="(part, index) in question.signatureHint.parts" :key="index">
            <span v-if="part.isCurrent" class="svc-expression-editor__signature-current">{{ part.text }}</span>
            <span v-else>{{ part.text }}</span>
          </template>
        </div>
        <div class="svc-expression-editor__popup-target">
          <SvComponent :is="'sv-popup'" :model="question.editor.suggestionsPopup"></SvComponent>
        </div>
      </div>
      <div
        v-if="question.activeProblem"
        class="svc-expression-editor__problem-popup"
        :id="question.problemId"
        ref="problemRef"
        role="group"
        @mousedown="preventFocusLoss"
        @focusout="(event) => question.onProblemBlur(event)"
      >
        <div class="svc-expression-editor__problem-message">{{ question.activeProblem.message }}</div>
        <button
          v-for="(fix, index) in question.activeProblemFixes"
          :key="index"
          type="button"
          class="svc-expression-editor__fix"
          @click="question.applyFix(fix)"
        >{{ fix.title }}</button>
      </div>
    </div>
    <div v-if="question.hasToolbar" class="svc-expression-editor__toolbar" @mousedown="onToolbarMouseDown">
      <SvComponent :is="'sv-action-bar'" :model="question.editor.toolbar"></SvComponent>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent, useBase, useQuestion } from "survey-vue3-ui";
import type { IExpressionEditTextUpdatedEvent, QuestionExpressionEditModel } from "survey-creator-core";
import { computed, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";
import ExpressionEditorMirror from "./ExpressionEditorMirror.vue";

const props = defineProps<{ question: QuestionExpressionEditModel }>();
const textareaRef = ref<HTMLTextAreaElement>();
const anchorRef = ref<HTMLElement>();
const problemRef = ref<HTMLElement>();
let mirror: HTMLElement | undefined;
let resizeObserver: ResizeObserver | undefined;
let resizeFrame: number | undefined;
let caretTimer: ReturnType<typeof setTimeout> | undefined;

const editor = props.question.ensureEditor();
const initialValue = editor ? editor.text : "";
useQuestion(props, textareaRef);
// the engine, its suggestions popup and list: the textarea's ARIA attributes and the mirror's caret read them
useBase(() => props.question.editor);
useBase(() => props.question.editor?.suggestionsPopup);
useBase(() => props.question.editor?.suggestionsList);
// survey-vue3-ui does not watch a PopupModel: a picker's popup changes its css class when a function's details
// expand (the popup gets wider)
(editor ? editor.toolbar.actions : []).forEach(action => {
  if (action.popupModel) useBase(() => action.popupModel);
});

// created on first use: not inside a render or a computed, where creating it would change what they read
const textAreaModel = props.question.textAreaModel;
const rootClass = computed(() =>
  textAreaModel.getCssClasses().root + " svc-expression-editor" + (props.question.hasToolbar ? " svc-expression-editor--with-toolbar" : "")
);

const onTextUpdated = (_: QuestionExpressionEditModel, options: IExpressionEditTextUpdatedEvent): void => {
  const textarea = textareaRef.value;
  if (!textarea) return;
  if (textarea.value !== options.text) textarea.value = options.text;
  if (options.focus) {
    textarea.focus();
    textarea.setSelectionRange(options.selectionStart, options.selectionEnd);
  }
  fitHeight();
};
const fitHeight = (): void => {
  props.question.fitHeight(textareaRef.value as HTMLElement);
  props.question.syncMirrorScroll(textareaRef.value as HTMLTextAreaElement, mirror as HTMLElement);
};
const updateAnchors = (): void => {
  props.question.updateCaretAnchor(mirror as HTMLElement, anchorRef.value as HTMLElement);
  props.question.updateProblemAnchor(mirror as HTMLElement, problemRef.value as HTMLElement);
};
// the mirror is rendered: the suggestions, the signature hint and the problem follow the text
const onMirrorRendered = (element: HTMLElement): void => {
  mirror = element;
  props.question.syncMirrorScroll(textareaRef.value as HTMLTextAreaElement, mirror);
  updateAnchors();
};
const onInput = (event: Event): void => {
  props.question.onInput(event);
  fitHeight();
};
const onKeyDown = (event: KeyboardEvent): void => {
  if (props.question.onEditorKeyDown(event)) return;
  // a held key repeats keydowns with no keyup: the caret is read after the browser has moved it
  if (caretTimer !== undefined) return;
  caretTimer = setTimeout(() => {
    caretTimer = undefined;
    onCaretChanged();
  });
};
const onCaretChanged = (): void => {
  const textarea = textareaRef.value;
  if (!textarea) return;
  props.question.onEditorCaretChanged(textarea.selectionStart, textarea.selectionEnd);
};
const onScroll = (): void => {
  props.question.syncMirrorScroll(textareaRef.value as HTMLTextAreaElement, mirror as HTMLElement);
  updateAnchors();
};
const onMouseMove = (event: MouseEvent): void => {
  const problem = problemRef.value;
  // the pointer went from the underline to the message: keep it open
  if (!!problem && problem.contains(event.target as Node)) return;
  props.question.updateHoveredProblem(mirror as HTMLElement, event.clientX, event.clientY);
};
const onMouseLeave = (): void => {
  const question = props.question;
  question.hoveredProblemIndex = -1;
};
// a click in a popup must not take the focus from the textarea
const preventFocusLoss = (event: MouseEvent): void => {
  event.preventDefault();
};
// A click on a toolbar button keeps the focus in the textarea, so the textarea doesn't lose it (and commit
// and validate the text) before the picker opens. A picker is drawn inside the toolbar: a click in it
// (its search box, a row, its buttons) keeps its default.
const onToolbarMouseDown = (event: MouseEvent): void => {
  const target = event.target as HTMLElement;
  if (!target || typeof target.closest !== "function" || !target.closest(".sv-popup")) event.preventDefault();
};

onMounted(() => {
  props.question.onEditorTextUpdated.add(onTextUpdated);
  const textarea = textareaRef.value;
  if (!textarea) return;
  // the textarea is not bound to the text: typing re-renders the mirror only
  textarea.defaultValue = initialValue;
  props.question.updateMirror(textarea, mirror as HTMLElement);
  fitHeight();
  updateAnchors();
  if (typeof ResizeObserver !== "undefined") {
    // a new width wraps the text again: the height and the mirror follow. In the next frame: a new
    // height inside the callback would make the browser report a ResizeObserver loop
    resizeObserver = new ResizeObserver(() => {
      if (resizeFrame !== undefined) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = undefined;
        if (!textareaRef.value) return;
        props.question.updateMirror(textareaRef.value, mirror as HTMLElement);
        fitHeight();
        updateAnchors();
      });
    });
    resizeObserver.observe(textarea);
  }
});
onUpdated(() => {
  updateAnchors();
});
onBeforeUnmount(() => {
  props.question.onEditorTextUpdated.remove(onTextUpdated);
  props.question.onEditorRemoved();
  resizeObserver?.disconnect();
  resizeObserver = undefined;
  if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame);
  resizeFrame = undefined;
  if (caretTimer !== undefined) clearTimeout(caretTimer);
  caretTimer = undefined;
});
</script>
