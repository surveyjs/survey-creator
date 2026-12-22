<template>
  <div class="svc-carry-forward-panel-wrapper">
    <div class="svc-carry-forward-panel">
      <ExpressionBanner v-if="model.expression" :model="model.expression" />
      <span v-else>{{ model.text }}{{ " " }}</span>
      <span v-if="model.actionText" class="svc-carry-forward-panel__link">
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
import ExpressionBanner from "./ExpressionBanner.vue";
defineProps<{ model: QuestionBannerParams }>();
</script>
