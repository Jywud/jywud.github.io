<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { ArrowUpRight, BookOpen, Clock3, Hash, Search, X } from 'lucide-vue-next';
import { data as notes } from './notes.data.js';
import LibraryArt from './LibraryArt.vue';

const categories = [
  '全部文章',
  'AI 入门',
  '知识科普',
  '产品探索',
  '实战应用',
  '编程开发',
  '前沿动态'
];
const tags = [...new Set(notes.flatMap((note) => note.tags))];
const guide = ['first-prompt', 'context', 'practice']
  .map((slug) => notes.find((note) => note.url === '/notes/' + slug + '.html'))
  .filter(Boolean);
const summary = ref();
const query = ref('');
const category = ref(categories[0]);
const tag = ref('');
const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/\s/g, '');
const results = computed(() => {
  const term = normalize(query.value);
  return notes.filter(
    (note) =>
      (category.value === categories[0] || note.category === category.value) &&
      (!tag.value || note.tags.includes(tag.value)) &&
      normalize(
        [note.title, note.description, note.category, ...note.tags, note.version].join(' ')
      ).includes(term)
  );
});

function readTag() {
  tag.value = tags.find((t) => location.hash === '#tag-' + encodeURIComponent(t)) ?? '';
}
onMounted(() => {
  readTag();
  window.addEventListener('hashchange', readTag);
});
onUnmounted(() => window.removeEventListener('hashchange', readTag));

function toggleTag(value) {
  if (summary.value.getBoundingClientRect().top < 80) {
    summary.value.scrollIntoView({ block: 'start' });
  }
  tag.value = value === tag.value ? '' : value;
  const hash = tag.value ? '#tag-' + encodeURIComponent(tag.value) : '';
  history.replaceState(history.state, '', location.pathname + location.search + hash);
}
function clear() {
  query.value = '';
  category.value = categories[0];
  toggleTag('');
}
</script>

<template>
  <main class="library">
    <section class="intro">
      <div class="wrap">
        <div class="lead">
          <div class="eyebrow"><span></span>DAYU AI LIBRARY</div>
          <h1><span>AI</span> 知识库</h1>
          <p>读懂新进展，学会用 AI 解决身边的问题。</p>
          <label class="lookup">
            <Search :size="19" />
            <input
              v-model="query"
              type="search"
              aria-label="搜索知识库"
              placeholder="搜索文章、主题或标签"
            />
          </label>
        </div>
        <LibraryArt class="art" />
      </div>
    </section>
    <div class="wrap">
      <div class="filters" role="group" aria-label="文章分类">
        <button
          v-for="item in categories"
          :key="item"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
        </button>
      </div>
      <div class="columns">
        <section>
          <div ref="summary" class="summary">
            <span role="status">共 {{ results.length }} 篇文章</span>
            <button v-if="tag" class="selected" @click="toggleTag('')">
              {{ tag }} <X :size="14" />
            </button>
            <button v-if="tag || query || category !== categories[0]" class="reset" @click="clear">
              清空筛选
            </button>
          </div>
          <div class="panel">
            <p v-if="!results.length" class="empty">没有匹配的文章，试试其他关键词或清空筛选。</p>
            <article v-for="note in results" :key="note.url">
              <a :href="note.url">
                <div class="meta">
                  <b>{{ note.category }}</b>
                  <span v-if="note.version" class="version">{{ note.version }}</span>
                  <time :datetime="note.reviewed">{{ note.reviewed }} 核对</time>
                  <span><Clock3 :size="14" />{{ note.minutes }} 分钟</span>
                </div>
                <h2>{{ note.title }}</h2>
                <p>{{ note.description }}</p>
                <ArrowUpRight class="open" :size="21" />
              </a>
              <div class="chips">
                <button
                  v-for="t in note.tags"
                  :key="t"
                  :aria-pressed="tag === t"
                  @click="toggleTag(t)"
                >
                  # {{ t }}
                </button>
              </div>
            </article>
          </div>
        </section>
        <aside>
          <section class="panel route">
            <h2><BookOpen :size="20" />新手阅读路线</h2>
            <ol>
              <li v-for="(note, i) in guide" :key="note.url">
                <a :href="note.url"
                  ><span>0{{ i + 1 }}</span
                  >{{ note.title }}</a
                >
              </li>
            </ol>
          </section>
          <section class="panel taglist">
            <h2><Hash :size="20" />主题标签</h2>
            <div class="chips">
              <button v-for="t in tags" :key="t" :aria-pressed="tag === t" @click="toggleTag(t)">
                {{ t }}
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  </main>
</template>

<style scoped>
.library {
  background: linear-gradient(var(--sky), var(--vp-c-bg) 800px);
  padding-bottom: 64px;
}
.intro {
  background:
    radial-gradient(ellipse at 71% 60%, #73bfff40, transparent 48%),
    linear-gradient(105deg, var(--vp-c-bg), var(--sky));
  position: relative;
  border-bottom: 1px solid var(--line);
}
.intro::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(#6195d318 1px, transparent 1px),
    linear-gradient(90deg, #6195d318 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(90deg, transparent, #000);
  pointer-events: none;
}
.intro .wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 44px 0;
}
.lead {
  width: min(48%, 485px);
}
.art {
  position: absolute;
  right: 4%;
  width: 43%;
  height: 92%;
}
h1 {
  font-size: clamp(42px, 4vw, 54px);
  line-height: 1.2;
  font-weight: 800;
  margin: 12px 0;
}
h1 span,
.open,
h2 svg,
.reset {
  color: var(--vp-c-brand-1);
}
p,
.summary,
.meta,
.chips {
  color: var(--vp-c-text-2);
}
.lookup {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  border: 1px solid var(--line);
  border-radius: 12px;
  margin-top: 23px;
  box-shadow: 0 5px 22px #255dbe0b;
}
.lookup:focus-within {
  border-color: var(--vp-c-brand-1);
}
input {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  height: 48px;
  color: var(--vp-c-text-1);
}
.filters,
.summary,
.chips,
.meta,
.meta span,
.selected,
h2 {
  display: flex;
  align-items: center;
}
.filters,
.chips,
.meta {
  flex-wrap: wrap;
}
.filters {
  gap: 8px;
  margin: 30px auto 20px;
}
button {
  border-radius: 9px;
  line-height: 1.5;
}
.filters button {
  font-weight: 550;
  padding: 9px 18px;
  font-size: 15px;
}
.filters button:hover,
.selected,
.chips button:hover {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
button[aria-pressed='true'],
button[aria-pressed='true']:hover {
  background: #235fed;
  color: white;
}
.columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 29%;
  gap: 28px;
}
.summary {
  scroll-margin-top: calc(var(--vp-nav-height) + 14px);
  min-height: 30px;
  font-size: 14px;
  gap: 10px;
  margin-bottom: 12px;
}
.selected {
  padding: 3px 8px;
  gap: 4px;
}
.reset {
  margin-left: auto;
}
.panel {
  background: var(--vp-c-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}
article {
  padding: 24px 28px;
}
article + article {
  border-top: 1px solid var(--line);
}
article a {
  position: relative;
  display: block;
}
.open {
  position: absolute;
  top: 1px;
  right: 0;
  color: var(--vp-c-text-2);
}
.meta {
  font-size: 13px;
  gap: 16px;
  line-height: 1.7;
  padding-right: 20px;
}
.meta span {
  gap: 5px;
}
.meta b,
.chips button {
  background: var(--sky);
  padding: 3px 10px;
  border-radius: 7px;
}
.meta b {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
h2 {
  text-wrap: balance;
  font-size: 21px;
  line-height: 1.55;
  font-weight: 700;
  margin: 12px 0 6px;
  gap: 9px;
}
a:hover h2,
a:hover .open,
li a:hover {
  color: var(--vp-c-brand-1);
}
article p {
  font-size: 15px;
  line-height: 1.75;
}
.chips {
  gap: 8px;
  margin-top: 14px;
}
.chips button {
  font-size: 13px;
}
.empty {
  padding: 56px 20px;
  text-align: center;
}
aside {
  padding-top: 42px;
}
aside .panel {
  padding: 23px;
}
.route {
  background: linear-gradient(132deg, var(--vp-c-bg), var(--sky));
}
aside h2 {
  margin: 0 0 20px;
  font-size: 18px;
}
li a {
  display: flex;
  align-items: baseline;
  gap: 12px;
  line-height: 1.7;
  font-size: 14px;
  position: relative;
}
li + li {
  margin-top: 18px;
}
li:not(:last-child) a:before {
  content: '';
  position: absolute;
  top: 25px;
  left: 12px;
  bottom: -19px;
  border-left: 1px dashed #78a6f9;
}
li span {
  flex: none;
  border-radius: 50%;
  text-align: center;
  font: 600 12px/26px var(--vp-font-family-base);
  width: 26px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.taglist {
  margin-top: 20px;
}
.taglist button {
  padding: 6px 10px;
}
@media (max-width: 1000px) {
  .meta .version {
    display: none;
  }
  .columns {
    gap: 16px;
    grid-template-columns: minmax(0, 1fr) 31%;
  }
  .filters button {
    padding: 8px 11px;
  }
  article,
  aside .panel {
    padding: 18px;
  }
  .art {
    right: 0;
  }
}
@media (max-width: 767px) {
  .columns {
    display: flex;
    flex-direction: column;
  }
  .intro .wrap {
    padding: 28px 0;
  }
  .eyebrow {
    justify-content: start;
    font-size: 10px;
  }
  .eyebrow:after {
    display: none;
  }
  .lead {
    width: 100%;
  }
  .art {
    width: 37%;
    height: auto;
    top: 12px;
    right: -2%;
  }
  h1 {
    font-size: 36px;
    margin: 10px 0;
  }
  .intro p {
    font-size: 14px;
  }
  .lookup {
    margin-top: 16px;
  }
  input {
    height: 44px;
    font-size: 16px;
  }
  .filters {
    gap: 5px;
    margin: 19px 0 10px;
  }
  .filters button {
    padding: 7px 8px;
    font-size: 14px;
  }
  .meta {
    gap: 8px;
    font-size: 12px;
    padding: 0;
  }
  .meta b,
  .chips button {
    padding: 3px 7px;
  }
  .open {
    display: none;
  }
  h2 {
    font-size: 18px;
  }
  article p {
    font-size: 14px;
  }
  aside {
    padding-top: 0;
  }
}
</style>
