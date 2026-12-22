<script setup lang="ts">
  import Hero from '@/design/bluenyang/assets/Mascot/bluenyang-hero.png';
  import LeftEye from '@/design/bluenyang/assets/Mascot/bluenyang-eye-left.png';
  import RightEye from '@/design/bluenyang/assets/Mascot/bluenyang-eye-right.png';
  import { onMounted, onUnmounted, ref } from 'vue';

  // Geometry of the 1200 x 650 art: where each eye socket sits.
  const ART_WIDTH = 1200;
  const SOCKETS = [
    { x: 449, y: 295 },
    { x: 555, y: 292 },
  ] as const;
  // The eyes rest a few art pixels off the bare socket (CSS percentages place them);
  // tracking is measured from the socket, so the rest offset is taken back out.
  const REST = [
    { x: 11, y: -2 },
    { x: -12, y: -1 },
  ] as const;

  type Offset = { x: number; y: number };

  const artEl = ref<HTMLImageElement | null>(null);
  const offsets = ref<[Offset, Offset]>([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);

  let rafId = 0;
  let pointer: { x: number; y: number } | null = null;
  let isTracking = false;

  function look(clientX: number, clientY: number): void {
    const art = artEl.value;
    if (!art) {
      return;
    }

    const rect = art.getBoundingClientRect();
    if (!rect.width) {
      return;
    }

    const ratio = rect.width / ART_WIDTH;
    const radius = Math.min(rect.width, rect.height) * 0.02;

    offsets.value = SOCKETS.map((socket, index) => {
      const angle = Math.atan2(
        clientY - rect.top - socket.y * ratio,
        clientX - rect.left - socket.x * ratio,
      );
      return {
        x: Math.cos(angle) * radius - REST[index].x * ratio,
        y: Math.sin(angle) * radius - REST[index].y * ratio,
      };
    }) as [Offset, Offset];
  }

  function tick(): void {
    rafId = 0;
    if (pointer) {
      look(pointer.x, pointer.y);
    }
  }

  function onPointerMove(event: PointerEvent): void {
    pointer = { x: event.clientX, y: event.clientY };
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function eyeStyle(index: 0 | 1): Record<string, string> {
    const offset = offsets.value[index];
    return { '--_x': `${offset.x}px`, '--_y': `${offset.y}px` };
  }

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    isTracking = !prefersReducedMotion && !isCoarsePointer;

    if (isTracking) {
      document.addEventListener('pointermove', onPointerMove, { passive: true });
    }
  });

  onUnmounted(() => {
    if (isTracking) {
      document.removeEventListener('pointermove', onPointerMove);
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
    }
  });
</script>

<template>
  <div class="bn-mascot">
    <img
      ref="artEl"
      class="bn-mascot__art"
      :src="Hero"
      alt="BlueNyang, a blue cat sitting in a field"
      width="1200"
      height="650"
      decoding="async"
    />
    <img
      class="bn-mascot__eye bn-mascot__eye--left"
      :src="LeftEye"
      alt=""
      width="75"
      height="70"
      :style="eyeStyle(0)"
    />
    <img
      class="bn-mascot__eye bn-mascot__eye--right"
      :src="RightEye"
      alt=""
      width="75"
      height="70"
      :style="eyeStyle(1)"
    />
  </div>
</template>
