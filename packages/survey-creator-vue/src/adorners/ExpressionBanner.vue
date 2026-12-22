<template>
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
      :role="banner.fieldRole"
      :tabindex="banner.fieldTabIndex"
      :aria-label="banner.fieldAriaLabel"
      @click="onFieldClick"
      @keydown="onFieldKeyDown"
    >
      <div
        ref="textRef"
        :class="banner.textCss"
        :style="{ '--ctr-expression-banner-max-rows': banner.fieldMaxRows }"
      >{{ banner.fieldText }}</div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent, useBase } from "survey-vue3-ui";
import type { ExpressionBannerModel } from "survey-creator-core";
import { computed, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";
const props = defineProps<{ model: ExpressionBannerModel }>();
const fieldRef = ref<HTMLElement>();
const textRef = ref<HTMLElement>();

// Redraws on the changes of the expression banner's model: the edit mode, the field's text and its problem.
// The model keeps the focus, the keys and the toolbar fit: the component calls its hooks.
useBase(() => props.model);
const banner = computed(() => props.model);

const afterRender = (): void => {
  banner.value?.afterRender(fieldRef.value, textRef.value);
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
