<script setup lang="ts">
  import type { ProjectBadge } from '@/data/about-content';

  defineProps<{
    badge: ProjectBadge;
  }>();

  // The word carries the state; the tone only supports it.
  const toneClass: Record<ProjectBadge, string> = {
    '진행 중': 'bn-badge--accent',
    '운영 중': 'bn-badge--success',
    유지보수: '',
  };
</script>

<template>
  <span class="bn-badge" :class="toneClass[badge]">{{ badge }}</span>
</template>
