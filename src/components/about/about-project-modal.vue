<script setup lang="ts">
  import type { ProjectItem } from '@/data/about-content';
  import BnDialog from '@/components/bn-dialog.vue';
  import AboutProjectBadge from './about-project-badge.vue';
  import { Icon } from '@iconify/vue';
  import { computed } from 'vue';

  const props = defineProps<{
    project: ProjectItem | null;
  }>();

  const emit = defineEmits<{
    close: [];
  }>();

  // A challenge is written "problem → solution"; show the two on their own lines.
  const challenges = computed(() =>
    (props.project?.challenges ?? []).map((text) => {
      const [problem, ...rest] = text.split(' → ');
      return { text, problem, solution: rest.join(' → ') };
    }),
  );
</script>

<template>
  <BnDialog :open="project !== null" labelledby="project-dialog-title" @close="emit('close')">
    <template v-if="project" #head>
      <div class="flex min-w-0 items-start gap-4">
        <span
          v-if="project.logo"
          class="bn-avatar bn-avatar--lg bn-avatar--rounded bn-avatar--ring bn-avatar--plate"
        >
          <img :src="project.logo" alt="" width="48" height="48" />
        </span>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 id="project-dialog-title" class="bn-modal__title">{{ project.title }}</h2>
            <AboutProjectBadge v-if="project.badge" :badge="project.badge" />
          </div>
          <p class="bn-modal__meta">{{ project.period }}, {{ project.role }}</p>
        </div>
      </div>
    </template>

    <template v-if="project">
      <p class="type-body bn-text-soft">{{ project.teaser }}</p>

      <section>
        <h3 class="type-label bn-text-muted">Tech stack</h3>
        <ul class="bn-chips mt-3">
          <li v-for="tech in project.techStack" :key="tech">
            <span class="bn-badge bn-badge--outline">{{ tech }}</span>
          </li>
        </ul>
      </section>

      <section>
        <h3 class="type-label bn-text-muted">Features</h3>
        <ul class="bn-text-soft mt-3 grid list-disc gap-2 pl-5">
          <li v-for="item in project.features" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section>
        <h3 class="type-label bn-text-muted">Challenges</h3>
        <ul class="mt-3 grid list-none gap-3 p-0">
          <li v-for="item in challenges" :key="item.text" class="bn-well bn-well--sm grid gap-1">
            <span class="bn-text-muted">{{ item.problem }}</span>
            <span v-if="item.solution" class="flex items-start gap-2">
              <Icon
                icon="lucide:corner-down-right"
                class="bn-icon bn-icon--sm mt-0.5"
                aria-hidden="true"
              />
              <span>{{ item.solution }}</span>
            </span>
          </li>
        </ul>
      </section>

      <section>
        <h3 class="type-label bn-text-muted">Learnings</h3>
        <ul class="bn-text-soft mt-3 grid list-disc gap-2 pl-5">
          <li v-for="item in project.learnings" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section>
        <h3 class="type-label bn-text-muted">Links</h3>
        <ul class="bn-chips mt-3">
          <li v-for="link in project.links" :key="link.href">
            <a :href="link.href" target="_blank" rel="noreferrer" class="bn-chip bn-chip--lg">
              {{ link.label }}
              <Icon icon="lucide:arrow-up-right" class="bn-icon bn-icon--sm" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>
    </template>
  </BnDialog>
</template>
