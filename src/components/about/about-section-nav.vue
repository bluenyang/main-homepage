<script setup lang="ts">
  import { aboutSections, type AboutSectionId } from '@/data/about-content';
  import { onMounted, onUnmounted, ref } from 'vue';

  const activeId = ref<AboutSectionId>('intro');

  function scrollToSection(id: AboutSectionId): void {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateActive(): void {
    const offset = 100;
    let current: AboutSectionId = 'intro';
    for (const section of aboutSections) {
      const el = document.getElementById(section.id);
      if (!el) {
        continue;
      }
      if (el.getBoundingClientRect().top - offset <= 0) {
        current = section.id;
      }
    }
    activeId.value = current;
  }

  onMounted(() => {
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', updateActive);
  });
</script>

<template>
  <ul class="bn-pills" aria-label="About sections">
    <li v-for="section in aboutSections" :key="section.id">
      <button
        type="button"
        class="bn-pill"
        :aria-current="activeId === section.id ? 'true' : undefined"
        @click="scrollToSection(section.id)"
      >
        {{ section.label }}
      </button>
    </li>
  </ul>
</template>
