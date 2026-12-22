<script setup lang="ts">
  import { aboutSections, type AboutSectionId } from '@/data/about-content';
  import { isMenuGroup, menuItems } from '@/data/menu-item';
  import { useSidebar } from '@/stores/use-sidebar';
  import { Icon } from '@iconify/vue';
  import { computed, onUnmounted, ref, watch } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  const isAboutPage = computed(() => route.name === 'About');
  const { isOpen, closeSidebar } = useSidebar();
  const openedMenu = ref<string | null>(null);

  function toggleMenu(name: string): void {
    openedMenu.value = openedMenu.value === name ? null : name;
  }

  function scrollToSection(id: AboutSectionId): void {
    closeSidebar();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      closeSidebar();
    }
  }

  watch(isOpen, (open) => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      window.addEventListener('keydown', onKeydown);
    } else {
      window.removeEventListener('keydown', onKeydown);
      openedMenu.value = null;
    }
  });

  watch(() => route.fullPath, closeSidebar);

  onUnmounted(() => {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', onKeydown);
  });
</script>

<template>
  <div class="bn-scrim lg:hidden" :class="{ 'is-open': isOpen }" @click="closeSidebar"></div>
  <div
    id="sidebar-panel"
    class="bn-drawer lg:hidden"
    :class="{ 'is-open': isOpen }"
    role="dialog"
    aria-modal="true"
    aria-labelledby="sidebar-title"
  >
    <div class="bn-drawer__head">
      <h2 id="sidebar-title" class="bn-drawer__title">Menu</h2>
      <button
        id="sidebar-close-btn"
        type="button"
        class="bn-btn bn-btn--ghost bn-btn--icon"
        aria-label="Close"
        @click="closeSidebar"
      >
        <Icon icon="lucide:x" class="bn-icon" aria-hidden="true" />
      </button>
    </div>

    <template v-if="isAboutPage">
      <div>
        <p class="bn-drawer__group-label">On this page</p>
        <ul class="bn-nav bn-nav--lg bn-nav--stack">
          <li v-for="section in aboutSections" :key="section.id">
            <button type="button" class="bn-nav__link w-full" @click="scrollToSection(section.id)">
              {{ section.label }}
            </button>
          </li>
        </ul>
      </div>
      <hr class="bn-divider" />
    </template>

    <ul class="bn-nav bn-nav--lg bn-nav--stack">
      <li v-for="menuItem in menuItems" :key="menuItem.name">
        <template v-if="!isMenuGroup(menuItem)">
          <a
            v-if="menuItem.external"
            :href="menuItem.href"
            target="_blank"
            rel="noreferrer"
            class="bn-nav__link"
            @click="closeSidebar"
          >
            {{ menuItem.name }}
          </a>
          <router-link v-else :to="menuItem.href" class="bn-nav__link" @click="closeSidebar">
            {{ menuItem.name }}
          </router-link>
        </template>
        <template v-else>
          <button
            type="button"
            class="bn-nav__link w-full"
            :aria-expanded="openedMenu === menuItem.name"
            :aria-controls="`sidebar-group-${menuItem.name}`"
            @click="toggleMenu(menuItem.name)"
          >
            {{ menuItem.name }}
            <Icon icon="lucide:chevron-down" class="bn-icon bn-menu__chev" aria-hidden="true" />
          </button>
          <div
            :id="`sidebar-group-${menuItem.name}`"
            class="bn-collapse"
            :class="{ 'is-open': openedMenu === menuItem.name }"
          >
            <ul class="bn-nav bn-nav--sm bn-nav--stack pl-4">
              <li v-for="child in menuItem.children" :key="child.name">
                <a
                  :href="child.href"
                  target="_blank"
                  rel="noreferrer"
                  class="bn-nav__link"
                  :tabindex="openedMenu === menuItem.name ? undefined : -1"
                  @click="closeSidebar"
                >
                  {{ child.name }}
                </a>
              </li>
            </ul>
          </div>
        </template>
      </li>
    </ul>
  </div>
</template>
