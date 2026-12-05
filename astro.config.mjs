// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import starlight from "@astrojs/starlight";

/**
 * 站点公开 URL。GitHub Pages 用户站点（R1827-beep.github.io）固定为此域名，
 * 用于 canonical 链接、Open Graph 和 sitemap。
 */
const site = process.env.SITE_URL ?? "https://r1827-beep.github.io";

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: "ignore",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    // starlight 必须排在 mdx 之前（其内置的 expressive-code 要求）
    starlight({
      /** 知识库标题 */
      title: "知识库",
      description: "个人知识库：学习笔记、教程与技术文档（占位，待替换）。",
      /** 中文为默认语言 */
      defaultLocale: "zh",
      locales: {
        root: { label: "中文", lang: "zh" },
      },
      sidebar: [
        { label: "知识库首页", slug: "docs" },
        { label: "青少年 AI 实践笔记", slug: "docs/ai-practice-notes" },
        { label: "明湾校训解读", slug: "docs/mingwan-motto" },
        { label: "别做被数据束缚的木偶", slug: "docs/not-a-puppet" },
        { label: "海洋保护科普", slug: "docs/ocean-birds" },
      ],
    }),
    mdx(),
    sitemap({ filter: (page) => !page.includes("/404") }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
