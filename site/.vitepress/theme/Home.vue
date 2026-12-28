<script setup>
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Grid2X2,
  Radio,
  FlaskConical,
  CodeXml
} from 'lucide-vue-next';
import Whale from './Whale.vue';
import Subscribe from './Subscribe.vue';
import { data as notes } from './notes.data.js';

const topics = [
  [BookOpen, 'AI 知识科普', '从零开始，读懂大模型和 AI 原理', '/notes/context.html', '#306bff'],
  [Boxes, 'AI 产品探索', '对比热门产品，找到适合你的 AI', '/notes/products.html', '#7851ec'],
  [Grid2X2, 'AI 工具导航', '按场景挑选写作、绘图和办公工具', '/tools.html', '#009d99'],
  [Radio, 'AI 前沿动态', '跟踪模型发布，读懂技术新进展', '/frontier.html', '#287bdc'],
  [FlaskConical, 'AI 实战应用', '跟着案例，用 AI 解决日常难题', '/notes/practice.html', '#db7c23'],
  [CodeXml, 'AI 编程开发', '探索编程助手、开发技巧与开源项目', '/notes/code.html', '#565ee3']
];
</script>

<template>
  <main class="lab">
    <section class="hero">
      <div class="wrap">
        <div class="copy">
          <div class="eyebrow"><span></span> DAYU AI LAB</div>
          <h1>大鱼<span>AI</span>研究室</h1>
          <h2>探索 AI 的无限可能</h2>
          <p>从知识科普到产品体验，从实用工具到真实案例，<br />和大鱼一起看懂 AI，用好 AI。</p>
          <div class="actions">
            <a href="#explore" class="action primary">开始探索 <ArrowRight :size="18" /></a>
            <Subscribe />
          </div>
        </div>
        <div class="visual" aria-hidden="true">
          <Whale />
        </div>
      </div>
      <svg class="sea" viewBox="0 0 1440 126" preserveAspectRatio="none" aria-hidden="true">
        <path
          v-for="i in 18"
          :key="i"
          :d="`M-100 ${i * 5} C235 ${140 - i * 4} 424 ${-18 + i * 8} 820 ${70 + i * 2} S1320 ${-25 + i * 6} 1540 ${58 - i * 2}`"
        />
      </svg>
    </section>
    <div class="wrap sections">
      <section id="explore">
        <h2 class="section-title">探索研究室 <span>EXPLORE</span></h2>
        <div class="topics">
          <a
            v-for="[icon, name, desc, href, color] in topics"
            :key="name"
            :href="href"
            :style="{ '--accent': color }"
          >
            <span class="symbol"><component :is="icon" :size="26" :stroke-width="1.8" /></span>
            <div>
              <h3>{{ name }}</h3>
              <p>{{ desc }}</p>
            </div>
            <ArrowUpRight class="go" :size="18" />
          </a>
        </div>
      </section>
      <section class="reading">
        <div>
          <h2 class="section-title">
            最新文章 <span>NOTES</span>
            <a class="all-notes" href="/library.html">全部文章 <ArrowRight :size="16" /></a>
          </h2>
          <a class="note" v-for="note in notes.slice(0, 4)" :key="note.url" :href="note.url">
            <small>{{ note.category }}</small>
            <h3>{{ note.title }}</h3>
            <ArrowRight :size="18" />
          </a>
        </div>
        <aside>
          <img src="/avatar.webp" alt="" width="62" height="62" loading="lazy" />
          <h3>你好，我是大鱼</h3>
          <p>
            我在公众号里拆解 AI
            原理，试用新产品，也分享自己踩过的坑。希望每次读完，你都能带走一个可以马上试试的方法。
          </p>
          <Subscribe />
        </aside>
      </section>
    </div>
  </main>
</template>
