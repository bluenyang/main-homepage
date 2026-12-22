<script setup lang="ts">
  import CatMark from '@/design/bluenyang/assets/Logos/bluenyang.svg';
  import { aboutIntro } from '@/data/about-content';
  import { Icon } from '@iconify/vue';

  function isMail(href: string): boolean {
    return href.startsWith('mailto:');
  }
</script>

<template>
  <section
    id="intro"
    class="bn-section grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_var(--field-lg)] lg:gap-16"
  >
    <div class="grid justify-items-start gap-6">
      <h1 class="type-heading-xl">{{ aboutIntro.headline }}</h1>
      <p class="type-body-lg bn-text-soft">{{ aboutIntro.subline }}</p>
      <p class="type-body bn-text-soft max-w-prose-width">{{ aboutIntro.body }}</p>
      <div class="mt-2 flex flex-wrap gap-3">
        <a
          v-for="cta in aboutIntro.ctas"
          :key="cta.label"
          :href="cta.href"
          :target="isMail(cta.href) ? undefined : '_blank'"
          :rel="isMail(cta.href) ? undefined : 'noreferrer'"
          class="bn-btn bn-btn--lg"
          :class="{ 'bn-btn--outline': !('primary' in cta && cta.primary) }"
        >
          <Icon :icon="cta.icon" class="bn-icon" aria-hidden="true" />
          {{ cta.label }}
        </a>
      </div>
    </div>

    <aside class="grid justify-items-start gap-5">
      <span class="bn-avatar bn-avatar--2xl bn-avatar--ring bn-avatar--plate">
        <img :src="CatMark" alt="" width="128" height="128" />
      </span>
      <div>
        <p class="type-display-md">{{ aboutIntro.nameKo }}</p>
        <p class="type-body bn-text-muted">{{ aboutIntro.nameEn }}, {{ aboutIntro.brand }}</p>
      </div>
      <ul class="grid list-none gap-2 p-0">
        <li
          v-for="fact in aboutIntro.facts"
          :key="fact.text"
          class="type-body-sm bn-text-soft flex items-center gap-2"
        >
          <Icon :icon="fact.icon" class="bn-icon bn-icon--sm" aria-hidden="true" />
          {{ fact.text }}
        </li>
      </ul>
    </aside>
  </section>
</template>
