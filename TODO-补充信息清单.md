# 需要你补充的信息清单

站点已经用**占位内容**搭建完成并上线。下面按优先级列出需要替换成真实信息的所有位置。
改完对应文件后 `git push` 即可自动重新发布。

## 1. 个人基础信息（最重要）

| 信息 | 文件位置 | 当前占位值 |
| --- | --- | --- |
| 姓名/昵称 | `src/config/site.ts` → `name`、`legalName`；`src/config/pages/about.ts` → `hero.title` | `Su Weichao` / `苏伟超（占位）` |
| 邮箱 | `src/config/site.ts` → `email`；`cta.href`（mailto）；`src/content/legal/privacy.mdx`、`terms.mdx` | `hello@example.com` |
| 站点标题 | `src/config/site.ts` → `title` | `Su Weichao · 个人网站` |
| 站点描述（SEO） | `src/config/site.ts` → `description` | 占位文案 |
| GitHub 主页 | `src/config/site.ts` → `liveDemo.href`、`socials`、footer；`astro.config.mjs`（如需） | `https://github.com/R1827-beep` |
| 其他社交链接（X/微博/小红书/B站/知乎…） | `src/config/site.ts` → `socials`、`footer` | 只有 GitHub 和 X 占位 |

## 2. 首页

| 信息 | 文件位置 |
| --- | --- |
| Hero 一句话简介 | `src/pages/index.astro`（搜「占位简介」） |
| FAQ 问答（4 条） | `src/config/pages/home.ts` |
| 知识库入口卡片的描述 | `src/pages/index.astro`（搜「占位文案）基于 Starlight」） |

## 3. 关于我页（/about）

| 信息 | 文件位置 |
| --- | --- |
| Hero 简介 | `src/config/pages/about.ts` → `hero.description` |
| 自我介绍段落（2 段 + 1 句高亮） | `src/config/pages/about.ts` → `story` |
| 个人照片（2 张，替换 `src/assets/images/about/` 下的图） | `story.photos` |
| 技能与兴趣（4 张卡片） | `src/config/pages/about.ts` → `values.items` |
| 个人时间线（教育/工作/项目经历） | `src/config/pages/about.ts` → `history.milestones` |

## 4. 作品页（/projects）

文件：`src/config/pages/projects.ts`
- 4 个占位项目：名称、描述、技术标签、在线链接（`link`）、源码仓库（`repo`）
- 增删项目：直接增删 `projects` 数组元素

## 5. 博客（/blog）

- 真实文章：放进 `src/content/blog/`（`.md` 或 `.mdx`），frontmatter 参考 `hello-world.mdx`
- 占位配图：`src/assets/images/blog/` 下的图片是模板自带的，请换成自己的（或用文章里引用的相对路径指向新图）
- 作者信息：每篇文章 frontmatter 的 `author` 字段
- 分类：`src/config/pages/blog.ts` → `categories`（当前：随笔 / 技术 / 项目，可改）

## 6. 知识库（/docs，Starlight）

- 占位文档：`src/content/docs/docs/` 下的 `index.mdx`、`getting-started.md`、`writing-notes.md`、`resources.md`
- 新增文档：在该目录新建 `.md`，再到 `astro.config.mjs` → `starlight.sidebar` 加一条
- 知识库标题/描述：`astro.config.mjs` → `starlight.title` / `description`

## 7. 其他

| 信息 | 文件位置 |
| --- | --- |
| 头像/favicon | `public/favicon.svg`（及 `public/` 下其他图标） |
| OG 分享图 | `public/og.png`（1200×630） |
| 隐私政策/服务条款 | `src/content/legal/privacy.mdx`、`terms.mdx`（现在是占位简版） |
| 站点语言方向 | 当前文案以中文为主，如需双语可参考 i18n 方案再做 |

## 8. GitHub Pages 状态确认

- 仓库：`R1827-beep.github.io`（公开）
- 部署方式：GitHub Actions（`.github/workflows/deploy.yml`），推送到 `main` 自动构建发布
- 需要手动确认一次：仓库 **Settings → Pages → Source 选 “GitHub Actions”**（首次部署前设置一次即可）
- 线上地址：<https://r1827-beep.github.io>
