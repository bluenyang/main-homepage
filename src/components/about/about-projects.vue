<script setup lang="ts">
  import { aboutProjects, type ProjectItem } from '@/data/about-content';
  import AboutProjectBadge from './about-project-badge.vue';
  import AboutProjectModal from './about-project-modal.vue';
  import { ref } from 'vue';

  // Typed as the general item so optional fields (logo, badge) stay optional.
  const projects: readonly ProjectItem[] = aboutProjects;
  const selected = ref<ProjectItem | null>(null);

  function initials(title: string): string {
    return title.trim().slice(0, 2).toUpperCase();
  }
</script>

<template>
  <section
    id="projects"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <h2 class="type-heading-lg">Featured Projects</h2>
    <ul class="bn-list bn-list--lg">
      <li
        v-for="project in projects"
        :key="project.id"
        class="bn-list__row group relative items-start"
      >
        <div class="flex min-w-0 flex-1 gap-4">
          <span
            class="bn-avatar bn-avatar--lg bn-avatar--rounded bn-avatar--ring"
            :class="{ 'bn-avatar--plate': project.logo }"
            :role="project.logo ? undefined : 'img'"
            :aria-label="project.logo ? undefined : project.title"
          >
            <img v-if="project.logo" :src="project.logo" alt="" width="48" height="48" />
            <template v-else>{{ initials(project.title) }}</template>
          </span>
          <div class="bn-list__main">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="bn-list__title">
                <!-- The button's ::after covers the row, so the whole row opens the dialog. -->
                <button
                  type="button"
                  class="group-hover:text-accent cursor-pointer text-left transition-colors duration-(--dur-short) ease-(--ease-out) after:absolute after:inset-0"
                  @click="selected = project"
                >
                  {{ project.title }}
                </button>
              </h3>
              <AboutProjectBadge v-if="project.badge" :badge="project.badge" />
            </div>
            <p class="bn-list__text">{{ project.teaser }}</p>
            <p class="type-body-sm bn-text-muted mt-1">{{ project.role }}</p>
          </div>
        </div>
        <span class="bn-list__meta sm:mt-0.5">{{ project.period }}</span>
      </li>
    </ul>
    <AboutProjectModal :project="selected" @close="selected = null" />
  </section>
</template>
