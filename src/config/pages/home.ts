/**
 * 首页文案（路由 "/"）。
 * ------------------------------------------------------------ 
 * 首页组件直接写在 src/pages/index.astro；FAQ 数据在这里。
 * 内容来源：Richard SU 补充信息表格（2026-12-05）。
 */
import { eyebrowIcons } from "@/config/pages/shared";
import type { FaqContent } from "@/components/sections/Faq.astro";

export const faq: FaqContent = {
  heading: {
    eyebrow: { label: "FAQ", icon: eyebrowIcons.question, tone: "lime" },
    title: "常见问题\n",
    titleMuted: "解答",
    description: "关于我、AI 和我在做的事情，一些常被问到的问题。",
  },
  items: [
    {
      question: "你和 AI 是什么关系？",
      answer:
        "同行，不是主仆。它是通晓万象的魔法师，我是提出问题的那个人；我不愿做被数据束缚的木偶。",
    },
    {
      question: "你最想用科技解决什么问题？",
      answer:
        "海洋保护，从深圳的海草床和身边的鸟开始，用互动技术让更多人看见并参与。",
    },
    {
      question: "青少年学 AI 最重要的是什么？",
      answer:
        "不是先学多难的代码，而是先学会提出真问题。精准提问与流畅表达，是驾驭 AI 的另一把钥匙。",
    },
    {
      question: "机器给不了人类的，到底是什么？",
      answer:
        "独属于人类的细腻共情、天马行空的创意、无边无际的想象力——藏在心底、AI 永远无法复刻的珍宝。",
    },
    {
      question: "这次来 WAIC UP! 最想收获什么？",
      answer:
        "看前沿技术如何走向真实场景，认识更多大湾区的青年 builder，把香港的视野带回深圳校园。",
    },
  ],
};
