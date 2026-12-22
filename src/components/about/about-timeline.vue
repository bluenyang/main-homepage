<script setup lang="ts">
  import type { ExperienceItem } from '@/data/about-content';
  import { Icon } from '@iconify/vue';

  defineProps<{
    items: readonly ExperienceItem[];
  }>();

  const emit = defineEmits<{
    detail: [item: ExperienceItem];
  }>();
</script>

<template>
  <ol class="bn-timeline">
    <li v-for="item in items" :key="item.id" class="bn-timeline__item">
      <p class="bn-timeline__time">{{ item.period }}</p>
      <h3 class="bn-timeline__title">{{ item.title }}</h3>
      <p class="type-body-sm bn-text-muted">{{ item.org }}, {{ item.role }}</p>
      <p class="bn-timeline__text">{{ item.teaser }}</p>

      <ul class="type-body-sm bn-text-soft mt-3 grid list-disc gap-1.5 pl-5">
        <li v-for="bullet in item.bullets" :key="bullet">{{ bullet }}</li>
      </ul>

      <ul v-if="item.links?.length || item.hasDetailPanel" class="bn-chips mt-4">
        <li v-for="link in item.links" :key="link.href">
          <a :href="link.href" target="_blank" rel="noreferrer" class="bn-chip bn-chip--lg">
            {{ link.label }}
            <Icon icon="lucide:arrow-up-right" class="bn-icon bn-icon--sm" aria-hidden="true" />
          </a>
        </li>
        <li v-if="item.hasDetailPanel">
          <button type="button" class="bn-chip bn-chip--lg" @click="emit('detail', item)">
            <Icon icon="lucide:network" class="bn-icon bn-icon--sm" aria-hidden="true" />
            아키텍처 보기
          </button>
        </li>
      </ul>
    </li>
  </ol>
</template>
