<template>
  <div class="svc-carry-forward-panel-wrapper">
    <div class="svc-carry-forward-panel">
      <div v-if="model.title" class="svc-question-banner__text">
        <span class="svc-question-banner__title">{{ model.title }}</span>
        <span>{{ model.text }}</span>
      </div>
      <span v-else>{{ model.text }}{{ " " }}</span>
      <div v-if="model.buttonAction" class="svc-carry-forward-panel__action">
        <SvComponent :is="'sv-action-bar-item'" :item="model.buttonAction"></SvComponent>
      </div>
      <span v-else-if="model.actionText" class="svc-carry-forward-panel__link">
        <SvComponent
          :is="'svc-action-button'"
          :text="model.actionText"
          :click="model.onClick.bind(model)"
        >
        </SvComponent>
      </span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { SvComponent } from "survey-vue3-ui";
import type { QuestionBannerParams } from "survey-creator-core";
defineProps<{ model: QuestionBannerParams }>();
</script>
