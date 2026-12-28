<template>
  <svg viewBox="0 0 480 260" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="lib-cover" x2="0" y2="1">
        <stop stop-color="#55cdff" />
        <stop offset="1" stop-color="#144cec" />
      </linearGradient>
      <linearGradient id="lib-light" x1="0" y1=".2" x2=".85" y2=".7">
        <stop stop-color="#faffff" />
        <stop offset=".45" stop-color="#bceaff" />
        <stop offset="1" stop-color="#5895ff" />
      </linearGradient>
      <linearGradient id="lib-glass" x2=".3" y2="1">
        <stop stop-color="#3f97ff" stop-opacity=".82" />
        <stop offset="1" stop-color="#2357ef" stop-opacity=".97" />
      </linearGradient>
      <radialGradient id="lib-shadow">
        <stop stop-color="#246aff" stop-opacity=".35" />
        <stop offset="1" stop-color="#419dff" stop-opacity="0" />
      </radialGradient>
      <path id="lib-sheet" d="M240 125Q192 83 120 91L109 163Q184 158 240 201Z" />
      <g id="lib-wing">
        <path
          d="M240 138Q190 96 111 101L92 177Q165 172 233 216L240 217Z"
          fill="url(#lib-cover)"
          stroke="#78daff"
          stroke-width="2"
        />
        <use href="#lib-sheet" y="9" fill="#9ed3ff" stroke="white" />
        <use href="#lib-sheet" y="4" fill="#629cff" stroke="white" />
        <use href="#lib-sheet" fill="url(#lib-light)" stroke="#f4fcff" stroke-width="1.5" />
        <path
          d="M240 125Q200 80 142 68L135 143Q193 151 240 201Z"
          fill="url(#lib-glass)"
          stroke="#9ceaff"
          stroke-width="1.5"
        />
        <path
          d="M157 96Q190 106 216 128M156 111Q190 121 215 143M155 126Q175 131 190 141"
          stroke="#c1faff"
          stroke-linecap="round"
          stroke-width="3"
        />
        <path
          d="M104 132H55L40 117H18M151 192H90L73 209H50M164 65V42L149 27H113"
          stroke="#639fff"
          stroke-opacity=".7"
        />
        <circle cx="18" cy="117" r="3" fill="#479aff" />
        <circle cx="50" cy="209" r="4" stroke="#5a97ff" />
        <circle cx="113" cy="27" r="3.5" fill="#45bfff" />
      </g>
    </defs>
    <ellipse cx="240" cy="218" rx="158" ry="25" fill="url(#lib-shadow)" />
    <g stroke="#528eff" stroke-opacity=".4">
      <ellipse cx="240" cy="139" rx="216" ry="80" stroke-dasharray="3 6" />
      <ellipse cx="240" cy="136" rx="193" ry="94" transform="rotate(-12 240 136)" />
    </g>
    <use href="#lib-wing" />
    <use href="#lib-wing" transform="translate(480) scale(-1 1)" />
    <path
      d="M240 32Q246 65 276 69Q246 75 240 108Q234 75 204 69Q234 65 240 32Z"
      fill="url(#lib-cover)"
      stroke="#abebff"
      stroke-width="2"
    />
    <path d="M272 18Q274 31 286 33Q274 35 272 48Q270 35 258 33Q270 31 272 18Z" fill="#55b5ff" />
    <g fill="url(#lib-cover)">
      <circle cx="83" cy="68" r="7" />
      <circle cx="422" cy="182" r="8" />
      <circle cx="386" cy="55" r="4" />
      <circle cx="197" cy="51" r="3" />
    </g>
  </svg>
</template>
