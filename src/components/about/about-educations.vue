<script setup lang="ts">
  import { aboutEducations } from '@/data/about-content';
  import AboutTimeline from './about-timeline.vue';
</script>

<template>
  <section
    id="educations"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <h2 class="type-heading-lg">Educations</h2>
    <AboutTimeline :items="aboutEducations" />
  </section>
</template>
