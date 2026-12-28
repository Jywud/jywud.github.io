---
title: 第一次用 AI 写代码，先给它三个测试用例
category: 编程开发
tags: [提示词, 代码测试, AI 编程]
order: 1
description: 用一个去重小函数演示怎样把含糊的需求变成可检查的行为。
reviewed: '2026-12-28'
---

# 第一次用 AI 写代码，先给它三个测试用例

假设你要清理文章标签，直接请助手“写个去重函数”，它很可能返回一行 `new Set(tags)`。然而，标签前后的空格、大小写和空字符串怎么办？

## 把例子写进问题里

> 请实现 JavaScript 函数 cleanTags，输入是字符串数组。先去掉两端空白，过滤空值，再忽略大小写去重。保留第一次出现的拼写和顺序，不改动原数组。下面三个测试都要通过。

```js
import assert from 'node:assert/strict'

assert.deepEqual(cleanTags([' AI ', 'ai', '工具']), ['AI', '工具'])
assert.deepEqual(cleanTags(['', '  ']), [])
assert.deepEqual(cleanTags(['Vue', 'JS', 'vue']), ['Vue', 'JS'])
```

## 一种可读的实现

```js
function cleanTags(tags) {
  const seen = new Set()
  const result = []
  for (const tag of tags) {
    const label = tag.trim()
    const key = label.toLowerCase()
    if (!label || seen.has(key)) continue
    seen.add(key)
    result.push(label)
  }
  return result
}
```

把测试和函数放在同一个 `tags.mjs` 文件中，运行 `node tags.mjs`。试着删掉 `.trim()` 再跑一次，看看哪条断言最先失败。这个小实验可以检查测试是否真的约束了你关心的行为。

## 让编程智能体交付可检查的结果

如果你用的是能直接改文件、运行命令的助手，可以把下面这段要求附在任务后面。

> 先保存测试并运行，说明第一次失败的原因。只改实现，不改已有断言。再次运行后，给出实际执行的命令、退出状态和改动文件。没有运行环境时明确说明。

再留一道没告诉助手的题。`['  AI', 'ai ', 'Ai', 'a i']` 应当返回 `['AI', 'a i']`。这能检查它有没有擅自把中间的空格也删掉。

更多开发资源见[前端技术与开源项目](/archive.md)。
