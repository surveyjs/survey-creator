<template>
  <div
    class="svc-item-value-wrapper"
    @pointerdown="adorner.onPointerDown($event)"
    :data-sv-drop-target-item-value="adorner.isDraggable ? item.value : null"
    ref="root"
    :class="{
      'svc-item-value-wrapper--wysiwyg': wysiwygChoices,
      'svc-item-value--new': adorner.isNew,
      'svc-item-value--dragging': adorner.isDragging,
      'svc-item-value--ghost': adorner.isDragDropGhost,
      'svc-item-value--movedown': adorner.isDragDropMoveDown,
      'svc-item-value--moveup': adorner.isDragDropMoveUp,
    }"
  >
    <div class="svc-item-value__ghost"></div>
    <div class="svc-item-value-controls">
      <span
        v-if="adorner.isDraggable"
        class="svc-item-value-controls__button svc-item-value-controls__drag"
        :data-sv-tooltip="adorner.dragTooltip"
      >
        <SvComponent
          :is="'sv-svg-icon'"
          class="svc-item-value-controls__drag-icon"
          :iconName="'icon-drag-24x24'"
          :size="'auto'"
          :title="adorner.dragTooltip"
        ></SvComponent>
      </span>
      <SvComponent v-if="adorner.allowAdd" :is="'sv-action-bar-item'" :item="adorner.addAction"></SvComponent>
      <SvComponent v-if="adorner.allowRemove" :is="'sv-action-bar-item'" :item="adorner.removeAction"></SvComponent>
    </div>
    <div class="svc-item-value__item" @click="adorner.select(adorner, $event)">
      <SvComponent :is="componentName" v-bind="componentData"></SvComponent>
    </div>
    <div v-if="adorner.canShowPanel()" class="svc-item-value-controls svc-choice-elements-button-container">
       <SvComponent :is="'sv-action-bar-item'" v-if="adorner.canShowPanel()" :item="adorner.expandPanelAction" ></SvComponent>
    </div>
  </div>
  <SvComponent
    v-if="adorner.renderedShowPanel"
    :is="getPanelComponentName(item.panel)"
    v-bind="getPanelComponentData(item.panel)"
  />
</template>

<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import { useCreatorModel } from "@/creator-model";
import type { ItemValue, PanelModel, QuestionSelectBase } from "survey-core";
import {
  ItemValueWrapperViewModel,
  type SurveyCreatorModel,
} from "survey-creator-core";
import {
  computed,
  onBeforeUnmount,
  onMounted,
  onUnmounted,
  ref,
  watch,
} from "vue";

const root = ref<HTMLElement>();
const props = defineProps<{
  componentName: string;
  componentData: {
    data: {
      creator: SurveyCreatorModel;
    };
    question: QuestionSelectBase;
    item: ItemValue;
  };
}>();
const creator = computed(() => props.componentData.data.creator);
const question = computed(() => props.componentData.question);
const item = computed(() => props.componentData.item);
const wysiwygChoices = computed(() => {
  const plugin = creator.value?.getPlugin("designer", false) as { wysiwygMode?: boolean };
  const current = question.value;
  return !!plugin?.wysiwygMode && !!current && !current.isDescendantOf("imagepicker")
    && (current.isDescendantOf("radiogroup") || current.isDescendantOf("checkbox") || current.isDescendantOf("dropdown"));
});

const stopWatch = watch(
  () => item.value,
  (newValue, oldValue) => {
    if (newValue && root.value) {
      newValue.setRootElement(root.value);
    }
    if (oldValue) {
      oldValue.setRootElement(undefined as any);
    }
  }
);
onMounted(() => {
  if (root.value && item.value) {
    item.value.setRootElement(root.value);
  }
});
onUnmounted(() => {
  item.value.setRootElement(undefined as any);
});
const adorner = useCreatorModel(
  () =>
    new ItemValueWrapperViewModel(creator.value, question.value, item.value),
  [() => creator.value, () => question.value, () => item.value],
  (value) => {
    value.dispose();
  }
);

onBeforeUnmount(() => {
  stopWatch();
});


const getPanelComponentName = (panel: PanelModel): string => {
  const survey = creator.value.survey;
  if (survey) {
    const name = survey.getElementWrapperComponentName(panel);
    if (name) {
      return name;
    }
  }
  return "panel";
};
const getPanelComponentData = (panel: PanelModel): any => {
  const survey = creator.value.survey;
  let data: any;
  if (survey) {
    data = survey.getElementWrapperComponentData(panel);
  }
  return {
    componentName: "survey-panel",
    componentData: {
      element: panel,
      data: data,
    },
  };
};
</script>
