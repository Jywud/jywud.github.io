# 大鱼AI研究室

用 VitePress 维护的中文 AI 知识与实践网站。源码在 `site/`，保留旧站前端文章、工具和文档的原始链接。

## 本地开发

使用 Node.js 24。在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

运行 `npm run build` 构建到 `site/.vitepress/dist/`，完成后用 `npm run docs:preview` 预览。重新构建后请重启预览服务，避免引用旧资源。

## 内容维护

- 在 `site/notes/` 新建 Markdown 文件，参照现有文章填写 `title`、`description`、`category`、`tags`、`reviewed` 和 `order`。知识库也收录 `site/frontier.md`。首页显示前四篇，先按内容核对日期倒序，同日按 `order` 倒序。阅读时间按每分钟约 300 个汉字或英文单词估算。
- 发布前复查原文，`reviewed` 填实际核对日期（如 `'2026-12-28'`），不随构建自动刷新。涉及新功能的文章请写明 `version`、适用端、发布阶段和官方出处，区分发布说明、实际测试和演示材料。下次报道相关功能时，先检查旧文是否需要更新。
- 首页栏目在 `site/.vitepress/theme/Home.vue`，导航与搜索在 `site/.vitepress/config.mjs`。
- 公众号介绍在 `site/about.md`，头像和微信推广图在 `site/public/`。替换横幅时请检查手机端，窄屏样式会显示原图最左边的正方形区域。
- 旧站入口在 [前端技术与开源项目](site/archive.md)。示例文档和工具页由原静态页面恢复。

## GitHub Pages

`docs/` 保留可直接托管的静态快照，兼容原有的分支发布模式。不要直接修改生成文件。沿用分支发布时，先确认该目录没有手工文件，再运行 `npm run build -- --outDir docs` 重建并提交快照。此命令会清空原输出目录。

如果希望直接从源码自动发布，在仓库 Settings → Pages → Build and deployment 将 Source 设为 GitHub Actions。工作流在推送到 main 时构建并发布 `site/.vitepress/dist/`，也可以从 main 手动运行。此模式不依赖 `docs/` 快照，功能分支不会部署。

## AI 工具导航

编辑 `site/.vitepress/tools.mjs` 中对应场景的产品列表。每条记录依次填写名称、唯一图标标识、官方链接、价格标签、用途、检索关键词和可选的精选标记。标识也用于站内搜索的卡片锚点，修改前请考虑旧链接。新增场景时同步更新 `ToolDirectory.vue` 的图标映射。

产品图标取自 [Lobe Icons](https://github.com/lobehub/lobe-icons) 的 `@lobehub/icons-static-svg@1.107.0`，随站分发的许可位于 `site/public/tool-icons/LICENSE.txt`。商标归各自权利人所有。秘塔使用文字标识。发布前请核对精选、官网地址和价格标签，工具的免费额度与地区限制可能变化。
