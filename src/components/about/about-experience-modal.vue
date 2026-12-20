<script setup lang="ts">
  import type { ExperienceItem } from '@/data/about-content';
  import { glassPanelClass } from '@/data/about-content';
  import { Icon } from '@iconify/vue';
  import { onUnmounted, watch } from 'vue';
  import AboutHomelabDiagrams from './about-homelab-diagrams.vue';

  const props = defineProps<{
    item: ExperienceItem | null;
  }>();

  const emit = defineEmits<{
    close: [];
  }>();

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      emit('close');
    }
  }

  watch(
    () => props.item,
    (item) => {
      window.removeEventListener('keydown', onKeydown);
      if (item) {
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
      v-if="item"
      class="fixed inset-0 z-70 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`experience-modal-${item.id}`"
    >
      <button
        type="button"
        class="bg-overlay absolute inset-0"
        aria-label="Close experience details"
        @click="emit('close')"
      ></button>
      <div
        :class="[glassPanelClass, item.hasDetailPanel ? 'max-w-5xl' : 'max-w-2xl']"
        class="relative z-10 flex max-h-[85vh] w-full flex-col overflow-hidden shadow-xl"
      >
        <div
          class="border-border/60 flex shrink-0 items-start justify-between gap-4 border-b px-6 pt-5 pb-4 md:px-8 md:pt-6"
        >
          <div>
            <h3
              :id="`experience-modal-${item.id}`"
              class="text-foreground font-sans text-2xl font-semibold"
            >
              {{ item.title }}
            </h3>
            <p class="text-muted mt-1 font-sans text-sm">{{ item.org }} · {{ item.role }}</p>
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

        <div class="overflow-y-auto px-6 pt-5 pb-6 md:px-8 md:pb-8">
          <p v-if="item.detailSummary" class="text-foreground/90 font-sans text-sm leading-relaxed">
            {{ item.detailSummary }}
          </p>

          <AboutHomelabDiagrams v-if="item.id === 'homelab'" class="mt-8" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
