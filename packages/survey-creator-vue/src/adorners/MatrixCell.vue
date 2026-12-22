<template>
  <div
    tabindex="-1"
    class="svc-matrix-cell"
    @click="adorner?.selectContext(adorner, $event)"
    @mouseover="adorner?.hover($event, $event.currentTarget)"
    @mouseleave="adorner?.hover($event, $event.currentTarget)"
  >
    <div
      class="svc-matrix-cell--selected"
      :class="{ 'svc-visible': adorner?.isSelected }"
    ></div>
    <div
      v-if="adorner?.isExpressionCell && adorner.column"
      ref="expressionColumnRef"
      class="svc-matrix-cell__expression-column"
      :class="{ 'svc-matrix-cell__expression-column--merged': adorner.isMergedExpressionColumn }"
      :data-expression-column="adorner.expressionColumnKey"
    >
      <div v-if="adorner.showExpressionColumnEditor" class="svc-matrix-cell__expression-editor" @click.stop>
        <ExpressionBanner :model="adorner.expressionColumnBanner" />
      </div>
    </div>
    <slot v-else></slot>
    <div
      v-if="adorner?.isSupportCellEditor"
      class="svc-matrix-cell__question-controls"
    >
      <SvComponent :is="'sv-action-bar-item'" :item="adorner.editAction"></SvComponent>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import {
  SurveyCreatorModel,
  MatrixCellWrapperViewModel,
} from "survey-creator-core";
import type { QuestionSelectBase } from "survey-core";
import { computed, onMounted, onUpdated, ref } from "vue";
import ExpressionBanner from "./ExpressionBanner.vue";
import { useCreatorModel } from "@/creator-model";

const props = defineProps<{
  componentData: any;
}>();
const creator = computed<SurveyCreatorModel>(() => props.componentData.creator);
const row = computed(() => props.componentData.row);
const column = computed(() => props.componentData.column);
const element = computed<QuestionSelectBase>(() => props.componentData.element);
const question = computed<QuestionSelectBase>(
  () => props.componentData.question
);
const adorner = useCreatorModel(
  () =>
    props.componentData
      ? new MatrixCellWrapperViewModel(
          creator.value,
          element.value,
          question.value,
          row.value,
          column.value || element.value.cell?.column
        )
      : undefined,
  [
    () => creator.value,
    () => row.value,
    () => column.value,
    () => question.value,
  ]
);
const expressionColumnRef = ref<HTMLElement>();
const afterRender = () => adorner.value?.afterRenderExpressionColumn(expressionColumnRef.value);
onMounted(afterRender);
onUpdated(afterRender);
</script>
