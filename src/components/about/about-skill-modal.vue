<script setup lang="ts">
  import type { SkillItem } from '@/data/about-content';
  import BnDialog from '@/components/bn-dialog.vue';
  import { Icon } from '@iconify/vue';

  defineProps<{
    skill: SkillItem | null;
  }>();

  const emit = defineEmits<{
    close: [];
  }>();

  function hostOf(href: string): string {
    return new URL(href).hostname.replace(/^www\./, '');
  }
</script>

<template>
  <BnDialog :open="skill !== null" size="sm" labelledby="skill-dialog-title" @close="emit('close')">
    <template v-if="skill" #head>
      <div class="flex min-w-0 items-center gap-3">
        <span class="bn-avatar bn-avatar--rounded bn-avatar--ring bg-surface">
          <Icon
            :icon="skill.icon"
            :class="skill.iconClass"
            class="bn-icon bn-icon--lg"
            aria-hidden="true"
          />
        </span>
        <h2 id="skill-dialog-title" class="bn-modal__title">{{ skill.name }}</h2>
      </div>
    </template>

    <template v-if="skill">
      <p class="type-body">{{ skill.summary }}</p>

      <section>
        <h3 class="type-label bn-text-muted">이렇게 썼어요</h3>
        <ul class="bn-chips mt-3">
          <li v-for="name in skill.usedIn" :key="name">
            <span class="bn-badge bn-badge--lg">{{ name }}</span>
          </li>
        </ul>
      </section>

      <section>
        <h3 class="type-label bn-text-muted">공식 사이트</h3>
        <ul class="bn-chips mt-3">
          <li>
            <a :href="skill.href" target="_blank" rel="noreferrer" class="bn-chip bn-chip--lg">
              {{ hostOf(skill.href) }}
              <Icon icon="lucide:arrow-up-right" class="bn-icon bn-icon--sm" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>
    </template>
  </BnDialog>
</template>
