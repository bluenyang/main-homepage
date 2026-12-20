<script setup lang="ts">
  import type { SkillItem } from '@/data/about-content';
  import { glassPanelClass } from '@/data/about-content';
  import { Icon } from '@iconify/vue';
  import { onUnmounted, watch } from 'vue';

  const props = defineProps<{
    skill: SkillItem | null;
  }>();

  const emit = defineEmits<{
    close: [];
  }>();

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      emit('close');
    }
  }

  function hostOf(href: string): string {
    return new URL(href).hostname.replace(/^www\./, '');
  }

  watch(
    () => props.skill,
    (skill) => {
      window.removeEventListener('keydown', onKeydown);
      if (skill) {
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeydown);
      } else {
        document.body.style.overflow = '';
      }
    },
  );

  onUnmounted(() => {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', onKeydown);
  });
</script>

<template>
  <Teleport to="body">
    <div
      v-if="skill"
      class="fixed inset-0 z-70 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
    >
      <button
        type="button"
        class="bg-overlay absolute inset-0"
        aria-label="Close skill details"
        @click="emit('close')"
      ></button>
      <div :class="glassPanelClass" class="relative z-10 w-full max-w-md p-6 shadow-xl">
        <div class="flex items-center justify-between gap-4">
          <div class="flex min-w-0 items-center gap-3">
            <span
              class="border-border bg-background/60 flex size-10 shrink-0 items-center justify-center rounded-xl border"
            >
              <Icon :icon="skill.icon" :class="skill.iconClass" class="size-6" aria-hidden="true" />
            </span>
            <h3 id="skill-modal-title" class="text-foreground font-sans text-xl font-semibold">
              {{ skill.name }}
            </h3>
          </div>
          <button
            type="button"
            class="text-foreground hover:bg-border/60 hover:text-accent inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
            aria-label="Close"
            @click="emit('close')"
          >
            <Icon icon="lucide:x" class="size-5" />
          </button>
        </div>

        <p class="text-foreground/90 mt-5 font-sans text-sm leading-relaxed">
          {{ skill.summary }}
        </p>

        <h4 class="text-muted mt-5 font-sans text-xs font-medium">이렇게 썼어요</h4>
        <ul class="mt-2 flex flex-wrap gap-2">
          <li
            v-for="name in skill.usedIn"
            :key="name"
            class="bg-accent/10 text-foreground rounded-full px-3 py-1 font-sans text-xs"
          >
            {{ name }}
          </li>
        </ul>

        <a
          :href="skill.href"
          target="_blank"
          rel="noreferrer"
          class="border-border text-foreground hover:border-accent hover:text-accent mt-6 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-sm transition-colors duration-200"
        >
          {{ hostOf(skill.href) }}
          <Icon icon="lucide:arrow-up-right" class="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </Teleport>
</template>
