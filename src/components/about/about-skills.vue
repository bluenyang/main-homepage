<script setup lang="ts">
  import { aboutSkills, type SkillItem } from '@/data/about-content';
  import AboutSkillModal from './about-skill-modal.vue';
  import { Icon } from '@iconify/vue';
  import { ref } from 'vue';

  const selected = ref<SkillItem | null>(null);
</script>

<template>
  <section
    id="skills"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <div>
      <h2 class="type-heading-lg">Skills</h2>
      <p class="type-body-sm bn-text-muted mt-2">기술을 누르면 설명이 열려요.</p>
    </div>
    <div class="divide-border divide-y">
      <div
        v-for="group in aboutSkills"
        :key="group.group"
        class="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[var(--field-sm)_minmax(0,1fr)] sm:gap-6"
      >
        <h3 class="type-label bn-text-muted pt-1.5">{{ group.group }}</h3>
        <ul class="bn-chips">
          <li v-for="item in group.items" :key="item.name">
            <button
              type="button"
              class="bn-chip bn-chip--lg"
              :aria-label="`${item.name} 설명 보기`"
              @click="selected = item"
            >
              <Icon
                :icon="item.icon"
                :class="'iconClass' in item ? item.iconClass : undefined"
                class="bn-icon bn-icon--sm"
                aria-hidden="true"
              />
              {{ item.name }}
            </button>
          </li>
        </ul>
      </div>
    </div>
    <AboutSkillModal :skill="selected" @close="selected = null" />
  </section>
</template>
