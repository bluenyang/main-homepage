<script setup lang="ts">
  import { aboutContact } from '@/data/about-content';
  import { Icon } from '@iconify/vue';

  const links = [
    {
      label: 'Email',
      href: `mailto:${aboutContact.email}`,
      display: aboutContact.email,
      icon: 'lucide:mail',
    },
    {
      label: 'GitHub',
      href: aboutContact.github,
      display: 'github.com/bluenyang',
      icon: 'mdi:github',
    },
    {
      label: 'Blog',
      href: aboutContact.blog,
      display: 'blog.bluenyang.kr',
      icon: 'lucide:coffee',
    },
    {
      label: 'LinkedIn',
      href: aboutContact.linkedin,
      display: 'Gyutae Ahn',
      icon: 'mdi:linkedin',
    },
  ] as const;

  function isMail(href: string): boolean {
    return href.startsWith('mailto:');
  }
</script>

<template>
  <section
    id="contact"
    class="bn-section grid gap-6 lg:grid-cols-[var(--field-md)_minmax(0,1fr)] lg:gap-12"
  >
    <h2 class="type-heading-lg">Contact</h2>
    <div class="grid gap-3 sm:grid-cols-2">
      <a
        v-for="link in links"
        :key="link.label"
        :href="link.href"
        :target="isMail(link.href) ? undefined : '_blank'"
        :rel="isMail(link.href) ? undefined : 'noreferrer'"
        class="bn-card bn-card--sm bn-card--interactive flex items-center gap-3"
      >
        <Icon :icon="link.icon" class="bn-icon bn-icon--lg" aria-hidden="true" />
        <span class="min-w-0">
          <span class="type-caption bn-text-muted block">{{ link.label }}</span>
          <span class="type-label block truncate">{{ link.display }}</span>
        </span>
      </a>
    </div>
  </section>
</template>
