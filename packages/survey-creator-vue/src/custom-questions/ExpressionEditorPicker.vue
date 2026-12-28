<template>
  <div
    :class="'svc-expression-editor__picker svc-expression-editor__picker--' + model.kind"
    @mousedown="(e) => model.onMouseDown(e)"
    @dblclick="(e) => model.onDoubleClick(e)"
  >
    <div class="svc-expression-editor__picker-search">
      <input
        type="text"
        class="svc-expression-editor__picker-search-input"
        :value="model.filterText"
        :placeholder="model.searchPlaceholder"
        :aria-label="model.title"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        :aria-controls="model.listId"
        :aria-activedescendant="model.activeDescendant"
        autocomplete="off"
        spellcheck="false"
        @input="onSearchInput"
        @keydown="onSearchKeyDown"
      />
    </div>
    <!-- the scrollers are no Tab stops: the search box drives the list, and Tab goes to the buttons -->
    <div class="svc-expression-editor__picker-list" tabindex="-1">
      <SvComponent :is="'sv-list'" :model="model.list"></SvComponent>
    </div>
    <div v-if="!!model.functionDescription" class="svc-expression-editor__picker-details" tabindex="-1">
      <ExpressionFunctionDescription :description="model.functionDescription" :details="model.functionDetails"></ExpressionFunctionDescription>
    </div>
    <div v-if="!model.functionDescription && !!model.locVariableTitle" class="svc-expression-editor__picker-details" tabindex="-1">
      <!-- the title as the designer shows it: through the survey's markdown -->
      <div class="svc-expression-editor__picker-title"><SvComponent :is="'survey-string'" :locString="model.locVariableTitle" /></div>
    </div>
    <div class="svc-expression-editor__picker-footer">
      <SvComponent :is="'sv-action-bar'" :model="model.footer"></SvComponent>
    </div>
  </div>
</template>
<script lang="ts" setup>
// A toolbar button's picker: the search box, the list, the highlighted row's details and Cancel / Apply
import { SvComponent, useBase } from "survey-vue3-ui";
import type { ExpressionPickerModel } from "survey-creator-core";
import ExpressionFunctionDescription from "./ExpressionFunctionDescription.vue";
const props = defineProps<{ model: ExpressionPickerModel }>();
useBase(() => props.model);
const onSearchInput = (event: Event): void => {
  const model = props.model;
  model.filterText = (event.target as HTMLInputElement).value;
};
const onSearchKeyDown = (event: KeyboardEvent): void => {
  if (!props.model.onSearchKeyDown(event)) return;
  event.preventDefault();
  // the popup closes on Esc too: the picker has closed it already
  event.stopPropagation();
};
</script>
