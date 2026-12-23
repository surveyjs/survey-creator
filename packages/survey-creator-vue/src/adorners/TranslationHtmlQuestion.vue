<template>
  <div class="st-html-question" v-if="model">
    <div class="st-html-question__content">
      <div v-if="model.isEditable" :class="question.cssContent" role="presentation">
        <div :class="question.renderCssRoot">
          <SvComponent :is="'svc-html-question-adorner'" :element="question"></SvComponent>
        </div>
      </div>
      <slot v-else></slot>
    </div>
    <SvComponent
      :is="'sv-action-bar'"
      v-if="model.showActions"
      :model="model.actions"
    ></SvComponent>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import { useCreatorModel } from "@/creator-model";
import type { QuestionHtmlModel } from "survey-core";
import { TranslationHtmlViewModel } from "survey-creator-core";
import { computed } from "vue";

const props = defineProps<{
  componentData: { question: QuestionHtmlModel; data: any };
  componentName: string;
}>();
const question = computed(() => props.componentData.question);
const model = useCreatorModel(
  () =>
    new TranslationHtmlViewModel(
      props.componentData.question,
      props.componentData.data ? props.componentData.data.translation : undefined
    ),
  [() => props.componentData.question, () => props.componentData.data],
  (value) => value?.dispose()
);
</script>
