<script setup>
import { computed, ref } from 'vue';
import {
  Search,
  X,
  LayoutGrid,
  MessageCircle,
  ScanSearch,
  Image,
  Clapperboard,
  AudioLines,
  BriefcaseBusiness,
  CodeXml,
  Bot,
  Star,
  ArrowUpRight,
  ChevronDown
} from 'lucide-vue-next';
import ToolArt from './ToolArt.vue';
import { catalog, prices, tools } from '../tools.mjs';

const icons = {
  全部: LayoutGrid,
  对话: MessageCircle,
  搜索: ScanSearch,
  绘画: Image,
  视频: Clapperboard,
  音频: AudioLines,
  办公: BriefcaseBusiness,
  编程: CodeXml,
  智能体: Bot
};
const categories = ['全部', ...Object.keys(catalog)];
const query = ref('');
const category = ref('全部');
const price = ref('');
const picks = ref(false);
const input = ref();
const normalize = (str) =>
  str
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s._-]/g, '');
const entries = tools
  .map((t) => ({
    ...t,
    search: normalize([t.name, t.description, t.category, t.keywords].join(' '))
  }))
  .sort((a, b) => Number(b.featured) - Number(a.featured));
const matches = computed(() => {
  const terms = query.value.trim().split(/\s+/).map(normalize);
  return entries.filter(
    (t) =>
      (category.value === '全部' || t.category === category.value) &&
      (!price.value || t.price === price.value) &&
      (!picks.value || t.featured) &&
      terms.every((term) => t.search.includes(term))
  );
});
function clearSearch() {
  query.value = '';
  input.value.focus();
}
function reset() {
  category.value = '全部';
  price.value = '';
  picks.value = false;
  clearSearch();
}
// Preserve the original directory's section fragments on representative cards.
const legacyAnchors = {
  openai: '对话与写作',
  perplexity: '搜索与阅读',
  jimeng: '图像、视频与声音',
  notebooklm: '办公与开发'
};
</script>

<template>
  <main id="directory" class="directory">
    <section class="intro">
      <div class="wrap">
        <div class="summary">
          <div class="eyebrow"><span></span> DAYU AI TOOLS</div>
          <h1 id="ai-工具导航"><span>AI</span> 工具导航</h1>
          <p>收录 {{ tools.length }} 款 AI 工具，按场景找到适合你的那一款。</p>
          <div class="lookup" role="search">
            <Search :size="21" aria-hidden="true" />
            <input
              ref="input"
              v-model="query"
              type="search"
              aria-label="搜索工具"
              placeholder="搜索工具名称或用途，如翻译、绘画、写代码"
              @keydown.esc="clearSearch"
            />
            <button v-if="query" aria-label="清空关键词" @click="clearSearch">
              <X :size="18" />
            </button>
          </div>
        </div>
        <ToolArt class="art" />
      </div>
    </section>
    <div class="wrap">
      <nav class="categories" aria-label="按场景筛选">
        <button
          v-for="name in categories"
          :key="name"
          :aria-pressed="category === name"
          @click="category = name"
        >
          <component :is="icons[name]" :size="18" aria-hidden="true" />{{ name }}
        </button>
      </nav>
      <div class="results">
        <h2 aria-live="polite" aria-atomic="true">
          {{ query.trim() ? '搜索结果' : category + '工具' }} <span>{{ matches.length }}</span>
        </h2>
        <div class="options">
          <button class="picks" :aria-pressed="picks" @click="picks = !picks">
            <Star :size="16" :fill="picks ? 'currentColor' : 'none'" aria-hidden="true" /> 大鱼精选
          </button>
          <label>
            <select v-model="price" aria-label="收费方式">
              <option value="">全部价格</option>
              <option v-for="p in prices" :key="p">{{ p }}</option>
            </select>
            <ChevronDown :size="15" aria-hidden="true" />
          </label>
        </div>
      </div>
      <div v-if="matches.length" class="cards">
        <a
          v-for="tool in matches"
          :id="tool.icon"
          class="tool"
          :key="tool.icon"
          :href="tool.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="line" :id="legacyAnchors[tool.icon]">
            <div class="mark">
              <span v-if="tool.icon === 'metaso'">秘</span>
              <img
                v-else
                width="36"
                height="36"
                :src="`/tool-icons/${tool.icon}.svg`"
                alt=""
                loading="lazy"
              />
            </div>
            <h3>{{ tool.name }}</h3>
            <ArrowUpRight class="arrow" :size="18" aria-hidden="true" />
          </div>
          <p>{{ tool.description }}</p>
          <div class="meta">
            <span class="category">{{ tool.category }}</span>
            <span>{{ tool.price }}</span>
            <span class="pick" v-if="tool.featured"
              ><Star :size="13" fill="currentColor" aria-hidden="true" /> 精选</span
            >
          </div>
        </a>
      </div>
      <div v-else class="empty">
        <ScanSearch :size="34" aria-hidden="true" />
        <h3>没有找到符合条件的工具</h3>
        <p>试试其他关键词，或清除当前筛选条件。</p>
        <button @click="reset">重置筛选</button>
      </div>
      <div class="end">
        <p>
          价格标签仅供参考。免费额度、开放地区和订阅方案以官网为准，自部署可能产生服务器或模型费用。
        </p>
        <a href="/efficiency/online-tools.html">查看在线工具库 <ArrowUpRight :size="16" /></a>
      </div>
    </div>
  </main>
</template>
<style scoped src="./tools.css"></style>
