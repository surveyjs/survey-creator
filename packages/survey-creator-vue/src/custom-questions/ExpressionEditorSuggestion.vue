<template>
  <span v-if="item" class="svc-expression-editor__suggestion">
    <span class="svc-expression-editor__suggestion-title">{{ item.title }}</span>
    <span v-if="detail" class="svc-expression-editor__suggestion-detail">{{ detail }}</span>
  </span>
</template>
<script lang="ts" setup>
// A row of the suggestions: the title, with the detail (a signature or a value) dimmed after it
import type { Action, ListModel } from "survey-core";
import type { IExpressionSuggestion } from "survey-creator-core";
import { computed } from "vue";
// the list passes its other data (itemData, survey, page) too: they are no attributes of the row
defineOptions({ inheritAttrs: false });
const props = defineProps<{ item: Action, model: ListModel }>();
const detail = computed(() => {
  const suggestion: IExpressionSuggestion = props.item?.data;
  return suggestion ? suggestion.detail : undefined;
});
</script>
