import { createContentLoader } from 'vitepress';

// Count Chinese characters and Latin words, excluding frontmatter and link destinations.
function readingTime(src) {
  const body = src.replace(/^---[\s\S]*?\n---\s*/, '').replace(/\]\([^)]*\)/g, ']');
  const words = body.match(/\p{Script=Han}|[a-zA-Z0-9]+/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / 300));
}

export default createContentLoader(['notes/*.md', 'frontier.md'], {
  includeSrc: true,
  transform(pages) {
    return pages
      .map(({ url, frontmatter, src }) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(frontmatter.reviewed)) {
          throw new Error(url + ' 缺少内容核对日期，请填写 reviewed 字段（YYYY-MM-DD）');
        }
        return {
          ...frontmatter,
          tags: frontmatter.tags ?? [],
          url,
          minutes: readingTime(src)
        };
      })
      .sort(
        (a, b) =>
          b.reviewed.localeCompare(a.reviewed) ||
          (b.order ?? 0) - (a.order ?? 0) ||
          a.url.localeCompare(b.url)
      );
  }
});
