import { tools } from './tools.mjs';
import { defineConfig } from 'vitepress';

const title = '大鱼AI研究室';
const description =
  '用通俗的语言讲清 AI 原理，体验新产品，分享普通人也能上手的 AI 工具和实践方法。';

export default defineConfig({
  lang: 'zh-CN',
  title,
  description,
  head: [
    ['link', { rel: 'icon', href: '/avatar.webp' }],
    ['meta', { property: 'og:site_name', content: title }],
    ['meta', { property: 'og:image', content: 'https://jywud.github.io/whale.webp' }]
  ],
  themeConfig: {
    logo: '/avatar.webp',
    nav: [
      { text: '首页', link: '/' },
      { text: 'AI 学堂', link: '/notes/context' },
      { text: 'AI 产品', link: '/notes/products' },
      { text: '工具导航', link: '/tools' },
      { text: '实践笔记', link: '/notes/practice' },
      { text: '关于大鱼', link: '/about' }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Jywud' }],
    search: {
      provider: 'local',
      options: {
        // The directory is rendered by Vue, so provide its sections to the Markdown indexer.
        _render(src, env, md) {
          if (env.relativePath === 'tools.md') {
            src +=
              '\n\n# AI 工具导航\n\n' +
              tools
                .map((t) => `\n\n## ${t.name} {#${t.icon}}\n\n${t.description} ${t.keywords}`)
                .join('');
          }
          const html = md.render(src, env);
          return env.frontmatter?.search === false ? '' : html;
        },
        miniSearch: {
          options: {
            // 中文没有词间空格，为站内前缀搜索补充从每个汉字起始的词条。
            tokenize(text) {
              const terms = text.split(/[\s\p{P}\p{S}]+/u).filter(Boolean);
              for (const match of text.matchAll(/[\p{Script=Han}]+/gu)) {
                const chars = Array.from(match[0]);
                chars.forEach((_, i) => terms.push(chars.slice(i, i + 16).join('')));
              }
              return [...new Set(terms)];
            }
          }
        },
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索站内内容' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            displayDetails: '显示详情',
            backButtonTitle: '返回',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    outline: { label: '本页目录' },
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换为浅色模式',
    darkModeSwitchTitle: '切换为深色模式',
    notFound: {
      title: '找不到这个页面',
      quote: '试试搜索文章标题，或回到首页继续探索。',
      linkText: '回到首页'
    },
    footer: {
      message:
        '<a href="/archive.html">前端技术与开源项目</a> · <a href="/about.html">关于大鱼</a>',
      copyright: '© 2019–present 大鱼AI研究室'
    }
  }
});
