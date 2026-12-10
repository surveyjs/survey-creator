<template>
  <div v-if="view" class="svc-expression-editor__function">
    <div v-if="view.signature" class="svc-expression-editor__function-signature">{{ view.signature }}</div>
    <div v-if="view.description" class="svc-expression-editor__function-description">{{ view.description }}</div>
    <div v-if="view.parameters.length > 0" class="svc-expression-editor__function-parameters">
      <div v-for="(parameter, index) in view.parameters" :key="index" class="svc-expression-editor__function-parameter">
        <span class="svc-expression-editor__function-parameter-name">{{ parameter.text }}</span>
        <span v-if="parameter.description" class="svc-expression-editor__function-parameter-description">{{ parameter.description }}</span>
      </div>
    </div>
    <div v-if="view.resultText" class="svc-expression-editor__function-result">{{ view.resultText }}</div>
    <div v-if="details.canToggle(description)" class="svc-expression-editor__function-actions">
      <SvComponent :is="'sv-action-bar-item'" :item="details.toggleAction"></SvComponent>
    </div>
  </div>
</template>
<script lang="ts" setup>
// A function's details under the suggestions and in the function picker: its description, and its signature,
// parameters and result once the toggle shows them (without a description: its signature, with no toggle)
import { SvComponent, useBase } from "survey-vue3-ui";
import type { ExpressionFunctionDetails, IExpressionFunctionDescription } from "survey-creator-core";
import { computed } from "vue";
const props = defineProps<{ description: IExpressionFunctionDescription, details: ExpressionFunctionDetails }>();
useBase(() => props.details);
const view = computed(() => props.details.getView(props.description));
</script>
