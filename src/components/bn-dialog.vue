<script setup lang="ts">
  import { Icon } from '@iconify/vue';
  import { onMounted, onUnmounted, ref, watch } from 'vue';

  const props = defineProps<{
    open: boolean;
    /** id of the element that titles the dialog */
    labelledby: string;
    size?: 'sm' | 'md' | 'lg';
  }>();

  const emit = defineEmits<{
    close: [];
  }>();

  const dialogEl = ref<HTMLDialogElement | null>(null);

  function sync(open: boolean): void {
    const el = dialogEl.value;
    if (!el) {
      return;
    }

    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  // The native dialog handles Escape, focus and the backdrop; a click on the
  // backdrop lands on the dialog element itself.
  function onClick(event: MouseEvent): void {
    if (event.target === dialogEl.value) {
      emit('close');
    }
  }

  watch(() => props.open, sync, { flush: 'post' });

  onMounted(() => {
    sync(props.open);
  });

  onUnmounted(() => {
    document.body.style.overflow = '';
  });
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialogEl"
      class="bn-modal"
      :class="{ 'bn-modal--sm': size === 'sm', 'bn-modal--lg': size === 'lg' }"
      :aria-labelledby="labelledby"
      @close="emit('close')"
      @click="onClick"
    >
      <div class="bn-modal__head">
        <slot name="head" />
        <button
          type="button"
          class="bn-btn bn-btn--ghost bn-btn--icon"
          aria-label="Close"
          @click="emit('close')"
        >
          <Icon icon="lucide:x" class="bn-icon" aria-hidden="true" />
        </button>
      </div>
      <div class="bn-modal__body">
        <slot />
      </div>
    </dialog>
  </Teleport>
</template>
