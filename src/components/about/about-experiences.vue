<script setup lang="ts">
  import { aboutExperiences, type ExperienceItem } from '@/data/about-content';
  import AboutExperienceModal from './about-experience-modal.vue';
  import AboutTimeline from './about-timeline.vue';
  import { ref } from 'vue';

  const selected = ref<ExperienceItem | null>(null);
</script>

<template>
  <section
    id="experiences"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <h2 class="type-heading-lg">Experiences</h2>
    <AboutTimeline :items="aboutExperiences" @detail="selected = $event" />
    <AboutExperienceModal :item="selected" @close="selected = null" />
  </section>
</template>
