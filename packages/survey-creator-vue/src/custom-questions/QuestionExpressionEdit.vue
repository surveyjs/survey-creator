<template>
  <ExpressionEditor :key="question.uniqueId" :question="question"></ExpressionEditor>
</template>
<script lang="ts" setup>
import type { QuestionExpressionEditModel } from "survey-creator-core";
import ExpressionEditor from "./ExpressionEditor.vue";

// The editor sets up its question once (the engine, the textarea's text, the handlers): a new question
// mounts a new editor. Question ids are counted per survey, so the next property grid's question has the
// id of the last one, and Vue would pass it to the same editor.
defineProps<{ question: QuestionExpressionEditModel }>();
</script>
