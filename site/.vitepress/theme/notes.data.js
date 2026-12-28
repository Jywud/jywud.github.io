import { createContentLoader } from 'vitepress';

export default createContentLoader('notes/*.md', {
  transform(pages) {
    return pages
      .map(({ url, frontmatter }) => ({ url, ...frontmatter }))
      .sort((a, b) => b.order - a.order);
  }
});
