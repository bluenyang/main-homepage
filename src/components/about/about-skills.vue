<script setup lang="ts">
  import { aboutSkills, glassPanelClass, type SkillItem } from '@/data/about-content';
  import AboutSkillModal from './about-skill-modal.vue';
  import { Icon } from '@iconify/vue';
  import { ref } from 'vue';

  const selected = ref<SkillItem | null>(null);
</script>

<template>
  <section :id="'skills'" class="scroll-mt-32">
    <div :class="glassPanelClass" class="p-6 md:p-10">
      <h2 class="text-foreground font-sans text-2xl font-semibold">Skills</h2>
      <div class="mt-8 space-y-6">
        <div v-for="group in aboutSkills" :key="group.group">
          <h3 class="text-muted font-sans text-sm font-medium">
            {{ group.group }}
          </h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="item in group.items" :key="item.name">
              <button
                type="button"
                class="border-border bg-background/40 text-foreground hover:border-accent/60 hover:bg-accent/10 flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-sm transition-colors duration-200"
                :aria-label="`${item.name} 설명 보기`"
                @click="selected = item"
              >
                <Icon
                  :icon="item.icon"
                  :class="'iconClass' in item ? item.iconClass : undefined"
                  class="size-4 shrink-0"
                  aria-hidden="true"
                />
                {{ item.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <AboutSkillModal :skill="selected" @close="selected = null" />
  </section>
</template>
