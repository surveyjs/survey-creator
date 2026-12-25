<template>
  <div v-if="element" class="svc-html-question" :id="model ? element.renderedId : undefined">
    <SvComponent :is="'survey-string'" :locString="element.locHtml" />
  </div>
</template>
<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import type { QuestionHtmlModel } from "survey-core";

// The in-place editor of an html question. The designer renders it in the question adorner, which has
// no question root, so the element gets the question's id. The translation form view renders it
// inside the question, without an adorner model.
defineProps<{
  model?: any;
  element: QuestionHtmlModel;
}>();
</script>
