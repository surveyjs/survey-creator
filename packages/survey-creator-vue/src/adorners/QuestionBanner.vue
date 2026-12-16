<template>
  <div class="svc-carry-forward-panel-wrapper">
    <div class="svc-carry-forward-panel">
      <template v-if="banner">
        <div
          v-if="banner.editor"
          class="svc-expression-banner"
          @keydown="onEditorKeyDown"
          @focusout="onEditorFocusOut"
        >
          <SvComponent :is="'survey-expressionedit'" :question="banner.editor"></SvComponent>
        </div>
        <div v-else class="svc-expression-banner">
          <div
            ref="fieldRef"
            :class="banner.fieldCss"
            :role="banner.isFieldEditable ? 'button' : undefined"
            :tabindex="banner.isFieldEditable ? 0 : undefined"
            :aria-label="banner.isFieldEditable ? banner.fieldLabel : undefined"
            :aria-describedby="banner.isFieldEditable ? banner.textId : undefined"
            @click="onFieldClick"
            @keydown="onFieldKeyDown"
          >
            <div
              ref="textRef"
              :class="banner.textCss"
              :id="banner.textId"
              :style="{ '--ctr-expression-banner-max-rows': banner.fieldMaxRows }"
            >{{ banner.fieldText }}</div>
          </div>
        </div>
      </template>
      <span v-else>{{ model.text }}{{ " " }}</span>
      <span v-if="model.actionText" class="svc-carry-forward-panel__link">
        <SvComponent
          :is="'svc-action-button'"
          :text="model.actionText"
          :click="model.onClick.bind(model)"
        >
        </SvComponent>
      </span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent, useBase } from "survey-vue3-ui";
import type { ExpressionBannerModel, QuestionBannerParams } from "survey-creator-core";
import { computed, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";
const props = defineProps<{ model: QuestionBannerParams }>();
const fieldRef = ref<HTMLElement>();
const textRef = ref<HTMLElement>();

// Redraws on the changes of the expression banner's model: the edit mode, the field's text and its problem.
// The model keeps the focus, the keys and the toolbar fit: the component calls its hooks.
useBase(() => props.model.expression as ExpressionBannerModel);
const banner = computed(() => props.model.expression);

// After every render: the adorner can pass a new banner to the same component
const afterRender = (): void => {
  const model = banner.value;
  if (!model) return;
  const field = fieldRef.value;
  if (field) {
    model.afterRenderField(field, textRef.value as HTMLElement);
  } else {
    model.beforeDestroyField();
  }
  model.afterRenderEditor();
};
onMounted(afterRender);
onUpdated(afterRender);
onBeforeUnmount(() => {
  banner.value?.beforeDestroyField();
});
const onFieldClick = (): void => {
  banner.value?.startEditing();
};
const onFieldKeyDown = (event: KeyboardEvent): void => {
  banner.value?.onFieldKeyDown(event);
};
const onEditorKeyDown = (event: KeyboardEvent): void => {
  banner.value?.onEditorKeyDown(event);
};
const onEditorFocusOut = (event: FocusEvent): void => {
  banner.value?.onEditorFocusOut(event, event.currentTarget as HTMLElement);
};
</script>
