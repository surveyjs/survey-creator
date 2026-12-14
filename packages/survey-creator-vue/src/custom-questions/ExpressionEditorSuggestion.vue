<template>
  <span v-if="item" class="svc-expression-editor__suggestion">
    <SvComponent
      :is="'sv-svg-icon'"
      v-if="iconName"
      :className="'svc-expression-editor__suggestion-icon'"
      :iconName="iconName"
      :size="'auto'"
    ></SvComponent>
    <span class="svc-expression-editor__suggestion-title">{{ item.title }}</span>
    <span v-if="detail" class="svc-expression-editor__suggestion-detail">{{ detail }}</span>
  </span>
</template>
<script lang="ts" setup>
// A row of the suggestions: a function's or an operator's icon, the title, with the detail (a signature or a value)
// dimmed after it
import type { Action, ListModel } from "survey-core";
import type { IExpressionSuggestion } from "survey-creator-core";
import { SvComponent } from "survey-vue3-ui";
import { computed } from "vue";
// the list passes its other data (itemData, survey, page) too: they are no attributes of the row
defineOptions({ inheritAttrs: false });
const props = defineProps<{ item: Action, model: ListModel }>();
const suggestion = computed<IExpressionSuggestion>(() => props.item?.data);
const detail = computed(() => suggestion.value ? suggestion.value.detail : undefined);
const iconName = computed(() => suggestion.value ? suggestion.value.iconName : undefined);
</script>
