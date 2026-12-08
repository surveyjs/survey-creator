<template>
  <SvComponent :is="'sv-list'" :model="model"></SvComponent>
  <div v-if="!!functionDescription && !!editor" class="svc-expression-editor__suggestion-details">
    <ExpressionFunctionDescription :description="functionDescription" :details="editor.functionDetails"></ExpressionFunctionDescription>
  </div>
  <div v-if="!functionDescription && !!description" class="svc-expression-editor__suggestion-description">{{ description }}</div>
  <div v-if="!!result" class="svc-expression-editor__result">{{ result }}</div>
</template>
<script lang="ts" setup>
// The list, the focused row's details (a function's description, an operator's) and the expression's result,
// which a focused function's row does not show
import { SvComponent, useBase } from "survey-vue3-ui";
import type { ListModel } from "survey-core";
import type { IExpressionSuggestion, QuestionExpressionEditModel } from "survey-creator-core";
import { computed } from "vue";
import ExpressionFunctionDescription from "./ExpressionFunctionDescription.vue";
const props = defineProps<{ model: ListModel, question: QuestionExpressionEditModel }>();
useBase(() => props.model);
const suggestion = computed<IExpressionSuggestion | undefined>(() => props.model.focusedItem?.data);
const functionDescription = computed(() => suggestion.value?.functionDescription);
const description = computed(() => suggestion.value?.description);
const editor = computed(() => props.question?.editor);
const result = computed(() => editor.value?.suggestionsResultText);
</script>
