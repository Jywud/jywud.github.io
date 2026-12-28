<script setup>
// Paths follow the back, fluke and near flipper in the artwork's native coordinates.
const currents = [
  'M94 202 Q255 146 546 298 T973 463 Q1165 502 1300 346 Q1376 255 1460 172',
  'M213 347 Q426 571 673 597 Q970 631 1169 480 Q1269 386 1285 305 Q1281 259 1200 208',
  'M114 268 C319 334 358 502 607 537 Q657 545 705 523 Q817 547 877 644 T1118 855'
];
</script>

<template>
  <div class="swimmer">
    <img fetchpriority="high" src="/whale.webp" width="1536" height="1024" alt="" />
    <svg class="light" viewBox="0 0 1536 1024" fill="none">
      <g v-for="(path, i) in currents" :key="path" :style="{ '--delay': -i * 2.4 + 's' }">
        <path :d="path" pathLength="100" class="trail" />
        <path :d="path" pathLength="100" />
      </g>
      <circle
        v-for="i in 24"
        :key="i"
        :cx="980 + ((i * 131) % 440)"
        :cy="440 - ((i * 131) % 440) * 0.48 + ((i * 67) % 170) - 110"
        :r="1.4 + (i % 4) * 0.7"
        :style="{ '--delay': -i * 0.67 + 's' }"
      />
    </svg>
  </div>
</template>

<style scoped>
.swimmer {
  position: relative;
  pointer-events: none;
}
.light {
  display: none;
}
@media (prefers-reduced-motion: no-preference) {
  .swimmer {
    transform-origin: 46% 48%;
    animation: glide 8s ease-in-out infinite;
  }
  .light {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  path {
    stroke: white;
    stroke-width: 6;
    stroke-linecap: round;
    stroke-dasharray: 0.12 99.88;
    filter: drop-shadow(0 0 6px #55faff);
    animation: flow 8s linear var(--delay) infinite;
  }
  .trail {
    stroke: #91faff;
    stroke-width: 3;
    stroke-dasharray: 4 96;
    stroke-opacity: 0.55;
    animation-name: flow;
    animation-delay: calc(var(--delay) + 0.31s);
  }
  circle {
    fill: #328dff;
    animation: drift 4s ease-out var(--delay) infinite;
  }
}
@keyframes glide {
  0%,
  100% {
    transform: translate(0, 0) rotate(1.4deg);
  }
  25% {
    transform: translate(-1.1%, -2.6%) rotate(0.25deg);
  }
  50% {
    transform: translate(-0.35%, 0) rotate(-1.45deg);
  }
  75% {
    transform: translate(0.9%, 2.3%) rotate(-0.2deg);
  }
}
@keyframes flow {
  from {
    stroke-dashoffset: 0;
    opacity: 0;
  }
  10%,
  87% {
    opacity: 1;
  }
  to {
    stroke-dashoffset: -100;
    opacity: 0;
  }
}
@keyframes drift {
  from {
    transform: translate(0, 0);
    opacity: 0;
  }
  30% {
    opacity: 0.85;
  }
  to {
    transform: translate(105px, -76px);
    opacity: 0;
  }
}
</style>
