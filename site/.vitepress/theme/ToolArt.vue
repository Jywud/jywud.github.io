<template>
  <svg viewBox="0 0 490 260" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="glass" x2=".85" y2="1">
        <stop stop-color="#cff9ff" />
        <stop offset=".41" stop-color="#66c5ff" />
        <stop offset="1" stop-color="#3968ff" />
      </linearGradient>
      <linearGradient id="edge">
        <stop stop-color="#4082ff" />
        <stop offset=".47" stop-color="#a5f6ff" />
        <stop offset=".53" stop-color="#3c80ff" />
        <stop offset="1" stop-color="#3536e8" />
      </linearGradient>
      <linearGradient id="shine" x2=".2" y2="1">
        <stop stop-color="white" stop-opacity=".8" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </linearGradient>
      <g id="slab" stroke-width="1.5">
        <path
          d="M-83 0V12 Q-83 17 -76 21L-12 56 Q0 62 12 56L76 21Q83 17 83 12V0Z"
          fill="url(#edge)"
          stroke="#b5e8ff"
        />
        <path
          d="M-76 -9L-12 -43Q0 -49 12 -43L76 -9 Q90 0 76 9L12 43 Q0 49 -12 43L-76 9 Q-90 0 -76 -9Z"
          fill="url(#glass)"
          stroke="white"
        />
        <path
          d="M-67 -7L-10 -37 Q0 -42 10 -37L67 -7Q78 0 67 7L10 37 Q0 42 -10 37L-67 7Q-78 0 -67 -7Z"
          fill="url(#shine)"
          stroke="white"
          stroke-opacity=".6"
        />
      </g>
    </defs>
    <g stroke="#599aff" opacity=".4">
      <ellipse cx="250" cy="130" rx="233" ry="62" transform="rotate(-12 250 130)" />
      <ellipse
        cx="250"
        cy="130"
        rx="212"
        ry="84"
        transform="rotate(17 250 130)"
        stroke-dasharray="3 5"
      />
      <ellipse cx="250" cy="130" rx="170" ry="109" opacity=".45" />
    </g>
    <g fill="#579bff">
      <circle cx="132" cy="95" r="3" />
      <circle cx="331" cy="228" r="3" />
      <circle cx="465" cy="107" r="3" />
      <circle cx="206" cy="25" r="2" />
    </g>
    <g class="stack">
      <use href="#slab" x="250" y="162" opacity=".67" />
      <use href="#slab" x="250" y="129" opacity=".86" />
      <use href="#slab" x="250" y="96" />
      <g transform="translate(225 77) scale(1 .75)" fill="white">
        <path d="M23 0 Q26 22 48 24 Q26 27 23 49 Q19 27 -3 24 Q19 22 23 0Z" />
        <path d="M46 -4 Q47 5 57 6 Q47 8 46 17 Q44 8 35 6 Q44 5 46 -4Z" />
      </g>
    </g>
    <g
      v-for="[icon, x, y, angle] in [
        ['openai', 90, 61, -11],
        ['claude', 394, 56, 12],
        ['gemini', 119, 192, 9],
        ['deepseek', 411, 175, -9]
      ]"
      :key="icon"
      :transform="`translate(${x} ${y}) rotate(${angle})`"
      class="tile"
    >
      <rect x="-25" y="-25" width="50" height="50" rx="15" fill="white" stroke="#dae9ff" />
      <image :href="`/tool-icons/${icon}.svg`" x="-15" y="-15" width="30" height="30" />
    </g>
  </svg>
</template>
<style scoped>
.stack {
  filter: drop-shadow(0 14px 14px #1e67ec36);
}
.tile {
  filter: drop-shadow(0 6px 7px #114db524);
}
</style>
