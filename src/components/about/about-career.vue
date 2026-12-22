<script setup lang="ts">
  import { aboutCareers } from '@/data/about-content';
  import AboutTimeline from './about-timeline.vue';
</script>

<template>
  <section
    id="career"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <h2 class="type-heading-lg">Career</h2>
    <AboutTimeline :items="aboutCareers" />
  </section>
</template>
