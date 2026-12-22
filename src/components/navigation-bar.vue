<script setup lang="ts">
  import SidebarToggler from './sidebar-toggler.vue';
  import NavigationMenu from './navigation-menu.vue';
  import ThemeToggler from './theme-toggler.vue';
  import AboutSectionNav from './about/about-section-nav.vue';
  import { computed, onMounted, onUnmounted, ref } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  const isAboutPage = computed(() => route.name === 'About');
  const isScrolled = ref(false);

  function handleScroll(): void {
    isScrolled.value = window.scrollY > 8;
  }

  onMounted(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });
</script>

<template>
  <header class="bn-header" :class="{ 'is-scrolled': isScrolled }">
    <nav id="navbar" class="bn-header__bar" aria-label="Main">
      <div class="bn-header__start">
        <SidebarToggler />
        <router-link to="/" class="bn-header__brand" aria-label="BlueNyang, home">
          BlueNyang
        </router-link>
      </div>
      <div class="bn-header__nav">
        <AboutSectionNav v-if="isAboutPage" />
        <NavigationMenu v-else />
      </div>
      <div class="bn-header__end">
        <ThemeToggler />
      </div>
    </nav>
  </header>
</template>
