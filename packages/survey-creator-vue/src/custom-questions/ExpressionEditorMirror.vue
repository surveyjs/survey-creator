<template>
  <div class="svc-expression-editor__mirror" ref="root" aria-hidden="true">
    <template v-for="(segment, index) in segments" :key="index">
      <span v-if="segment.isCaret" v-bind="getAttributes(segment)"></span>
      <span v-else v-bind="getAttributes(segment)">{{ segment.text }}</span>
    </template>
  </div>
</template>
<script lang="ts" setup>
// The layer behind the textarea: token colors, problem underlines and the caret marker
import type { IExpressionEditSegment, QuestionExpressionEditModel } from "survey-creator-core";
import { computed, onMounted, onUpdated, ref } from "vue";
const props = defineProps<{ question: QuestionExpressionEditModel }>();
const emit = defineEmits<{ (e: "rendered", element: HTMLElement): void }>();
const root = ref<HTMLElement>();
const segments = computed(() => {
  // the text is not a reactive property of the engine: editorText follows it
  props.question.editorText;
  return props.question.getMirrorSegments();
});
// a span without a class or a problem has no such attributes (a bound class would render an empty one)
const getAttributes = (segment: IExpressionEditSegment): Record<string, string | number> => {
  const res: Record<string, string | number> = {};
  if (segment.cssClass) res.class = segment.cssClass;
  if (!segment.isCaret && segment.problemIndex !== undefined) res["data-problem-index"] = segment.problemIndex;
  return res;
};
onMounted(() => emit("rendered", root.value as HTMLElement));
onUpdated(() => emit("rendered", root.value as HTMLElement));
</script>
