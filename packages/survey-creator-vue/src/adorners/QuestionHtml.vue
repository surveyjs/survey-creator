<template>
  <QuestionBase
    :create-model="createModel"
    :element="componentData.element"
    :component-name="componentName"
    :component-data="componentData"
    :adorner-component="'svc-html-question-adorner'"
    :is-adorner-content="isEditable"
  ></QuestionBase>
</template>
<script lang="ts" setup>
import QuestionBase from "./QuestionBase.vue";
import {
  SurveyCreatorModel,
  QuestionAdornerViewModel,
  QuestionHtmlAdornerViewModel,
} from "survey-creator-core";
import type { Question } from "survey-core";
const props = defineProps<{
  componentName: string;
  componentData: any;
}>();
const isEditable = (adorner: QuestionAdornerViewModel) =>
  (adorner as QuestionHtmlAdornerViewModel).isHtmlEditable;
const createModel = () =>
  new QuestionHtmlAdornerViewModel(
    props.componentData.data as SurveyCreatorModel,
    props.componentData.element as Question,
    null as any
  );
</script>
