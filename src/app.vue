<script setup lang="ts">
  import NavigationBar from '@/components/navigation-bar.vue';
  import SiteFooter from '@/components/footer.vue';
  import Sidebar from '@/components/sidebar.vue';
</script>

<template>
  <NavigationBar />
  <main class="flex-1">
    <router-view />
  </main>
  <SiteFooter />
  <Sidebar />
</template>
