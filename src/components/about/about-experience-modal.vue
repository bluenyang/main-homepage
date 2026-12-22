<script setup lang="ts">
  import type { ExperienceItem } from '@/data/about-content';
  import BnDialog from '@/components/bn-dialog.vue';
  import AboutHomelabDiagrams from './about-homelab-diagrams.vue';

  defineProps<{
    item: ExperienceItem | null;
  }>();

  const emit = defineEmits<{
    close: [];
  }>();
</script>

<template>
  <BnDialog
    :open="item !== null"
    size="lg"
    labelledby="experience-dialog-title"
    @close="emit('close')"
  >
    <template v-if="item" #head>
      <div>
        <h2 id="experience-dialog-title" class="bn-modal__title">{{ item.title }}</h2>
        <p class="bn-modal__meta">{{ item.org }}, {{ item.role }}</p>
      </div>
    </template>

    <template v-if="item">
      <p v-if="item.detailSummary" class="type-body bn-text-soft">{{ item.detailSummary }}</p>
      <AboutHomelabDiagrams v-if="item.id === 'homelab'" />
    </template>
  </BnDialog>
</template>
