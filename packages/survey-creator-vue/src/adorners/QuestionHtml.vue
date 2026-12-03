<template>
  <QuestionBase
    :create-model="createModel"
    :element="componentData.element"
    :component-name="componentName"
    :component-data="componentData"
    :show-question-content="false"
    :adorner-component="'svc-html-question-adorner'"
  ></QuestionBase>
</template>
<script lang="ts" setup>
import QuestionBase from "./QuestionBase.vue";
import {
  SurveyCreatorModel,
  QuestionHtmlAdornerViewModel,
} from "survey-creator-core";
import type { Question } from "survey-core";
const props = defineProps<{
  componentName: string;
  componentData: any;
}>();
const createModel = () =>
  new QuestionHtmlAdornerViewModel(
    props.componentData.data as SurveyCreatorModel,
    props.componentData.element as Question,
    null as any
  );
</script>
