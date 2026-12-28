<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { renderer } from './whale/render.js';

const canvas = ref(null);
const ready = ref(false);
let dispose;
onMounted(() => {
  const el = canvas.value;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let scene,
    frame,
    last,
    elapsed = 1.15,
    visible = false,
    contextLost = false;
  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (now - last < 1000 / 32) return;
    if (last) elapsed += (now - last) / 1000;
    last = now;
    scene.draw(elapsed % 8);
    ready.value = true;
  }
  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    if (motion.matches) ready.value = false;
    if (contextLost || motion.matches || !visible || document.hidden) return;
    scene ??= renderer(el);
    if (scene) frame = requestAnimationFrame(draw);
  }
  function lost(e) {
    e.preventDefault();
    cancelAnimationFrame(frame);
    contextLost = true;
    scene = null;
    ready.value = false;
  }
  function restored() {
    contextLost = false;
    update();
  }
  const sizing = new ResizeObserver(([entry]) => {
    const width = Math.min(
      1152,
      Math.ceil((entry.contentRect.width * Math.min(2, devicePixelRatio)) / 3) * 3
    );
    if (width && el.width !== width) {
      el.width = width;
      el.height = (width * 2) / 3;
    }
  });
  sizing.observe(el);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(el);
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);
  el.addEventListener('webglcontextlost', lost);
  el.addEventListener('webglcontextrestored', restored);
  dispose = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    sizing.disconnect();
    document.removeEventListener('visibilitychange', update);
    motion.removeEventListener('change', update);
    el.removeEventListener('webglcontextlost', lost);
    el.removeEventListener('webglcontextrestored', restored);
    scene?.dispose();
  };
});
onBeforeUnmount(() => dispose?.());
</script>

<template>
  <img
    :class="{ hidden: ready }"
    fetchpriority="high"
    src="/whale.webp"
    width="1536"
    height="1024"
    alt=""
  />
  <canvas ref="canvas" width="1152" height="768" :class="{ hidden: !ready }" />
</template>
<style scoped>
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.hidden {
  opacity: 0;
}
:global(.dark .visual canvas) {
  filter: invert(1) hue-rotate(180deg) saturate(1.5);
}
</style>
