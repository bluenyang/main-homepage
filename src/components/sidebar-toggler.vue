<script setup lang="ts">
  import { useSidebar } from '@/stores/use-sidebar';
  import { Icon } from '@iconify/vue';

  const { isOpen, toggleSidebar } = useSidebar();
</script>

<template>
  <button
    id="sidebar-toggler"
    type="button"
    class="bn-btn bn-btn--ghost bn-btn--icon bn-header__menu-btn"
    :aria-expanded="isOpen"
    aria-controls="sidebar-panel"
    aria-label="Open menu"
    @click="toggleSidebar"
  >
    <Icon icon="lucide:menu" class="bn-icon" aria-hidden="true" />
  </button>
</template>
