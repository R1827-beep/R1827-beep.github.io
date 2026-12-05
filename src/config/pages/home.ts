/**
 * 首页文案（路由 "/"）。
 * ------------------------------------------------------------
 * 首页组件直接写在 src/pages/index.astro；
 * FAQ 数据在这里，方便修改。
 *
 * ⚠️ 全部为占位内容，待替换，见根目录 TODO-补充信息清单.md。
 */
import { eyebrowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "常见问题\n",
    titleMuted: "解答",
    description: "（占位文案）关于我、我的作品和这个站点的一些常见问题。",
  },
  items: [
    {
      question: "占位问题 1：你是做什么的？",
      answer: "占位回答：一句话介绍你的职业/方向。",
    },
    {
      question: "占位问题 2：这个网站是怎么搭建的？",
      answer: "占位回答：例如基于 Astro + Starlight，部署在 GitHub Pages。",
    },
    {
      question: "占位问题 3：可以和你合作吗？",
      answer: "占位回答：说明你的合作意向和联系方式。",
    },
    {
      question: "占位问题 4：知识库里有什么内容？",
      answer: "占位回答：介绍你的知识库/文档内容与使用方式。",
    },
  ],
};
