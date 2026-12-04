<template>
  <div v-if="element" class="svc-html-question" :id="element.renderedId">
    <SvComponent :is="'survey-string'" :locString="element.locHtml" />
  </div>
</template>
<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import type { QuestionHtmlModel } from "survey-core";

defineProps<{
  model: any;
  element: QuestionHtmlModel;
}>();
</script>
