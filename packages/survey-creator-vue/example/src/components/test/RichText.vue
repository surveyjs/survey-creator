<template>
  <Common :options="{ expandCollapseButtonVisibility: 'never', showLogicTab: true, showTranslationTab: true }" :use-slk="true"></Common>
</template>
<script lang="ts" setup>
import { onMounted } from "vue";
import { Serializer } from "survey-core";
import Common from "./Common.vue";

onMounted(() => {
  // html and inlinehtml render as rich text on their own. There is no renderStringHandler to attach.
  Serializer.findProperty("survey", "description").type = "html";
  Serializer.findProperty("page", "description").type = "html";
  Serializer.findProperty("question", "title").type = "inlinehtml";
  Serializer.findProperty("itemvalue", "text").type = "inlinehtml";
});
</script>
