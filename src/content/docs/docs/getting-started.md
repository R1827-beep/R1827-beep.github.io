---
title: 快速上手：如何使用这个知识库
description: 占位文档：介绍知识库的组织方式与写作规范。
---

这是知识库的**第一篇占位文档**。

## 目录结构

文档放在 `src/content/docs/docs/` 目录下，文件名即 URL：

| 文件 | 访问路径 |
| --- | --- |
| `getting-started.md` | `/docs/getting-started` |
| `notes/xxx.md` | `/docs/notes/xxx` |

## 新增一篇文档

1. 在 `src/content/docs/docs/` 下新建 `.md` 文件
2. 顶部写上 frontmatter（`title` 必填）
3. 在 `astro.config.mjs` 的 `starlight.sidebar` 中加入条目
4. 推送到 GitHub 后自动发布

## 写作规范（占位）

- 标题层级从 `##` 开始
- 每篇文档写一句 `description` 便于检索
