<template>
  <div
    v-if="model"
    class="svc-question__adorner"
    :class="model.rootCss()"
    @mouseover="model.hover($event, $event.currentTarget)"
    @mouseleave="model.hover($event, $event.currentTarget)"
    :data-sv-drop-target-survey-element="model.element.name || null"
    ref="root"
  >
    <div
      v-if="model.element.isInteractiveDesignElement"
      class="svc-question__content"
      :class="model.css()"
      v-key2click
      @click="model.select(model, $event)"
    >
      <div
        class="svc-question__drop-indicator svc-question__drop-indicator--left"
      ></div>
      <div
        class="svc-question__drop-indicator svc-question__drop-indicator--right"
      ></div>
      <div
        class="svc-question__drop-indicator svc-question__drop-indicator--top"
      ></div>
      <div
        class="svc-question__drop-indicator svc-question__drop-indicator--bottom"
      ></div>
      <div
        v-if="model.allowDragging"
        class="svc-question__drag-area"
        @pointerdown="model.onPointerDown($event)"
      >
        <SvComponent
          :is="'sv-svg-icon'"
          class="svc-question__drag-element"
          :iconName="'icon-drag-area-indicator_24x16'"
          :size="'auto'"
        ></SvComponent>
      </div>
      <div class="svc-widget__content">
        <SvComponent :is="componentName" v-bind="componentData"></SvComponent>
      </div>
      <div v-if="model.isEmptyElement" class="svc-panel__placeholder_frame">
        <div
          class="svc-panel__placeholder"
        ></div>
      </div>
      <div v-if="!model.wysiwygMode" class="svc-question__content-actions">
        <SvComponent
          :is="'sv-action-bar'"
          :model="model.actionContainer"
          :handleClick="false"
        ></SvComponent>
      </div>
      <div
        v-if="model.wysiwygMode && model.addItemActionContainer.hasVisibleActions"
        class="svc-question__footer"
        :class="{ 'svc-question__footer--visible': model.wysiwygFooterVisible }"
        @click.capture="(e) => model.select(model, e, false)"
        @click="(e) => model.select(model, e)"
      >
        <SvComponent :is="'sv-action-bar'" :model="model.addItemActionContainer" :handleClick="false"></SvComponent>
      </div>
    </div>

    <template v-if="!model.element.isInteractiveDesignElement">
      <SvComponent :is="componentName" v-bind="componentData"></SvComponent>
      <div v-if="model.isEmptyElement" class="svc-panel__placeholder_frame">
        <div class="svc-panel__placeholder">{{ model.placeholderText }}</div>
      </div>
    </template>
    <div
      v-if="model.wysiwygMode && model.element.isInteractiveDesignElement"
      class="svc-question__wysiwyg-toolbars"
      @click.capture="(e) => model.select(model, e, false)"
      @click="(e) => model.select(model, e)"
    >
      <div class="svc-question__wysiwyg-toolbar svc-question__wysiwyg-toolbar--main">
        <SvComponent :is="'sv-action-bar'" :model="model.actionContainer" :handleClick="false"></SvComponent>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { key2ClickDirective as vKey2click } from "survey-vue3-ui";
import { SvComponent } from "survey-vue3-ui";
import { useCreatorModel } from "@/creator-model";
import type { Question } from "survey-core";
import {
  SurveyCreatorModel,
  createQuestionAdorner,
} from "survey-creator-core";
import { onMounted, onUpdated, ref } from "vue";

const props = defineProps<{
  componentName: string;
  componentData: any;
}>();
const root = ref();
const model = useCreatorModel(
  () =>
    createQuestionAdorner(
      props.componentData.data as SurveyCreatorModel,
      props.componentData.element as Question,
      null as any
    ),
  [() => props.componentData.data, () => props.componentData.element],
  (value) => {
    value.dispose();
  }
);
onUpdated(() => {
  if (root.value && model.value) {
    model.value.rootElement = root.value;
  }
});
onMounted(() => {
  if (root.value && model.value) {
    model.value.rootElement = root.value;
  }
});
</script>
