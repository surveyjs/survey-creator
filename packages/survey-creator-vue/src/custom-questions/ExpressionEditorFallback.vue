<template>
  <SvComponent :is="'survey-comment'" :question="question" />
</template>
<script lang="ts" setup>
// Until the expression editor has a Vue renderer, expressionedit is the plain comment textarea
import { SvComponent } from "survey-vue3-ui";
import type { QuestionExpressionEditModel } from "survey-creator-core";
defineProps<{ question: QuestionExpressionEditModel }>();
</script>
