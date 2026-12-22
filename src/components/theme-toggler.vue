<script setup lang="ts">
  import { useDarkMode } from '@/stores/use-dark-mode';
  import { Icon } from '@iconify/vue';

  const { isDarkMode, toggleDarkMode } = useDarkMode();
</script>

<template>
  <button
    id="theme-toggle-btn"
    type="button"
    class="bn-btn bn-btn--ghost bn-btn--icon bn-theme-toggle"
    :aria-label="isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggleDarkMode"
  >
    <Icon
      icon="akar-icons:sun-fill"
      class="bn-icon bn-theme-toggle__icon"
      data-for="light"
      aria-hidden="true"
    />
    <Icon
      icon="akar-icons:moon-fill"
      class="bn-icon bn-theme-toggle__icon"
      data-for="dark"
      aria-hidden="true"
    />
  </button>
</template>
