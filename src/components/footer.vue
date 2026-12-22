<script setup lang="ts">
  import { contactEmails, socialLinks } from '@/data/social-link';
  import { Icon } from '@iconify/vue';
</script>

<template>
  <footer class="bn-footer">
    <div class="bn-footer__inner">
      <div class="bn-footer__top">
        <div>
          <p class="bn-footer__brand">BlueNyang</p>
          <p class="bn-footer__label">Email</p>
          <ul class="bn-footer__list">
            <li v-for="email in contactEmails" :key="email.address">
              <a :href="`mailto:${email.address}`" class="bn-link bn-link--quiet">
                {{ email.address }}
              </a>
            </li>
          </ul>
        </div>
        <div class="bn-footer__social">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.href"
            :aria-label="link.name"
            target="_blank"
            rel="noreferrer"
            class="bn-btn bn-btn--ghost bn-btn--icon bn-btn--lg"
          >
            <Icon :icon="link.icon" class="bn-icon" aria-hidden="true" />
          </a>
        </div>
      </div>
      <p class="bn-footer__legal">&copy; 2026 BlueNyang. All rights reserved.</p>
    </div>
  </footer>
</template>
