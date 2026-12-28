<script setup>
import { computed } from 'vue';
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-vue-next';
import { data as notes } from './notes.data.js';

const { Layout: BaseLayout } = DefaultTheme;
const { page } = useData();
const current = computed(() => {
  const url = '/' + page.value.relativePath.replace(/\.md$/, '.html');
  return notes.find((note) => note.url === url);
});

const related = computed(() => {
  if (!current.value) return [];
  const score = (note) =>
    note.tags.filter((t) => current.value.tags.includes(t)).length +
    Number(note.category === current.value.category);
  return notes
    .filter((note) => note !== current.value && score(note) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
});
</script>

<template>
  <BaseLayout>
    <template #doc-before>
      <div v-if="current" class="note-info">
        <a href="/library.html"><ArrowLeft :size="15" /> AI 知识库</a>
        <b>{{ current.category }}</b>
        <time :datetime="current.reviewed">{{ current.reviewed }} 核对</time>
        <span><Clock3 :size="14" />约 {{ current.minutes }} 分钟</span>
        <span v-if="current.version">{{ current.version }}</span>
      </div>
    </template>
    <template #doc-after>
      <div v-if="current" class="more-notes">
        <div class="note-info">
          <a
            v-for="tag in current.tags"
            :key="tag"
            :href="'/library.html#tag-' + encodeURIComponent(tag)"
            ># {{ tag }}</a
          >
        </div>
        <h2 v-if="related.length">相关阅读</h2>
        <a v-for="note in related" :key="note.url" :href="note.url"
          >{{ note.title }}<ArrowRight :size="16"
        /></a>
      </div>
    </template>
  </BaseLayout>
</template>

<style scoped>
.note-info,
.note-info a,
.note-info span,
.more-notes > a {
  display: flex;
  align-items: center;
  gap: 6px;
}
.note-info {
  flex-wrap: wrap;
  color: var(--vp-c-text-2);
  font-size: 13px;
  gap: 8px 16px;
  margin-bottom: 22px;
}
.note-info b {
  font-weight: 500;
}
.note-info a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.more-notes h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 14px;
}
.more-notes > a {
  justify-content: space-between;
  font-size: 15px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
}
.more-notes svg {
  flex: none;
}
.more-notes > a:hover {
  color: var(--vp-c-brand-1);
}
.note-info a:hover {
  text-decoration: underline;
}
</style>
