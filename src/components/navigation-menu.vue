<script setup lang="ts">
  import { isMenuGroup, menuItems } from '@/data/menu-item';
  import { Icon } from '@iconify/vue';
  import { onMounted, onUnmounted, ref } from 'vue';

  // Hover and keyboard focus open a group through CSS; this state covers tap.
  const openedMenu = ref<string | null>(null);

  function toggleMenu(name: string): void {
    openedMenu.value = openedMenu.value === name ? null : name;
  }

  function onDocumentClick(event: MouseEvent): void {
    const target = event.target as Element | null;
    if (!target?.closest('.bn-menu')) {
      openedMenu.value = null;
    }
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      openedMenu.value = null;
    }
  }

  onMounted(() => {
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeydown);
  });

  onUnmounted(() => {
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeydown);
  });
</script>

<template>
  <ul class="bn-nav">
    <li v-for="menuItem in menuItems" :key="menuItem.name">
      <template v-if="!isMenuGroup(menuItem)">
        <a
          v-if="menuItem.external"
          :href="menuItem.href"
          target="_blank"
          rel="noreferrer"
          class="bn-nav__link"
        >
          {{ menuItem.name }}
        </a>
        <router-link v-else :to="menuItem.href" class="bn-nav__link">
          {{ menuItem.name }}
        </router-link>
      </template>
      <div v-else class="bn-menu" :class="{ 'is-open': openedMenu === menuItem.name }">
        <button
          type="button"
          class="bn-nav__link bn-menu__trigger"
          aria-haspopup="true"
          :aria-expanded="openedMenu === menuItem.name"
          @click="toggleMenu(menuItem.name)"
        >
          {{ menuItem.name }}
          <Icon icon="lucide:chevron-down" class="bn-icon bn-menu__chev" aria-hidden="true" />
        </button>
        <ul class="bn-menu__panel">
          <li v-for="child in menuItem.children" :key="child.name">
            <a :href="child.href" target="_blank" rel="noreferrer" class="bn-menu__item">
              {{ child.name }}
            </a>
          </li>
        </ul>
      </div>
    </li>
  </ul>
</template>
