/**
 * 关于我页面文案（路由 "/about"）。
 * ------------------------------------------------------------
 * 页面上的所有文字都在这里；组件在 src/components/about/。
 *
 * ⚠️ 全部为占位内容，待替换为真实信息，见根目录 TODO-补充信息清单.md。
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";

export const meta = {
  title: "关于我",
  description:
    "Richard SU 的个人介绍：背景、技能与经历。（占位文案，待替换）",
};

export const hero = {
  /** Two-tone heading: first part grey, second part dark (each part on its own line on wide screens). */
  titleMuted: "你好，我是",
  title: "Richard SU",
  description:
    "一名开发者 / 创作者（占位简介，请替换为你的真实自我介绍：你是谁、在做什么、对什么感兴趣）。",
  primary: { label: "联系我", href: siteConfig.cta.href },
  /** 次要按钮：GitHub 主页（src/config/site.ts），新标签页打开。 */
  secondary: siteConfig.liveDemo,
};

export const story = {
  eyebrow: { label: "关于我", icon: eyebrowIcons.question, tone: "lime" as const },
  paragraphs: [
    "【占位段落 1】介绍一下你的背景：来自哪里、现在在哪里、做什么工作或学习什么方向。",
    "【占位段落 2】介绍你正在做的事情：当前的项目、兴趣领域、正在学习的技术等。",
  ],
  /** Last paragraph, shown darker and bolder. */
  highlight: "【占位高亮句】用一句话概括你的目标或信条。",
  /** Two photos under the text (wide one first). Paths in src/assets/images. */
  photos: [
    { src: "/images/about/story-clinician.png", alt: "占位图片 1，请替换为个人照片" },
    { src: "/images/about/story-consultation.png", alt: "占位图片 2，请替换为个人照片" },
  ],
};

/** 技能/特质卡片图标：48×48 网格描边路径，画在彩色底板上。 */
export const values = {
  eyebrow: { label: "技能与兴趣", icon: eyebrowIcons.hourglass, tone: "sky" as const },
  title: "我擅长的和",
  titleMuted: "我感兴趣的",
  items: [
    {
      title: "占位技能 1",
      text: "例如：Web 开发（Astro / React / TypeScript…），替换为你的真实技能。",
      tile: "#c8defb",
      icon: "M24 33c-6-4-10-7.5-10-12 0-3.3 2.5-6 5.5-6 2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.7 5.5 6 0 4.5-4 8-10 12Z",
    },
    {
      title: "占位技能 2",
      text: "例如：小程序 / 云开发 / 后端服务，替换为你的真实技能。",
      tile: "#d1c3fb",
      icon: "M14 33c0-4 3-7 7-7s7 3 7 7m0-17.7c1.8.5 3 2 3 3.7s-1.2 3.2-3 3.7m2 3.6c2.4.9 4 3.4 4 6.7M21 23a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    },
    {
      title: "占位兴趣 3",
      text: "例如：开源、游戏开发、设计、写作……替换为你的真实兴趣。",
      tile: "#c5eeec",
      icon: "m20 24 3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5l9-3.5Z",
    },
    {
      title: "占位兴趣 4",
      text: "再来一条你的技能或兴趣。",
      tile: "#f3f8e0",
      icon: "M14 17.5c0-1.7 1.3-3 3-3h14c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9l-5 4v-4c-1.7 0-3-1.3-3-3v-9Z",
    },
  ],
};

export const history = {
  eyebrow: { label: "我的经历", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "个人时间线",
  description: "教育、工作与项目经历（占位，请替换）。",
  /** Card shown in the centre when the page loads (0 = first). */
  start: 1,
  /** Seconds between automatic steps (0 turns autoplay off). */
  autoplay: 3,
  labels: {
    region: "个人里程碑",
    prev: "上一个节点",
    next: "下一个节点",
  },
  /** `progress` = how much of the bar is filled (0–1). */
  milestones: [
    {
      year: "20XX",
      title: "占位起点",
      text: "例如：开始学习编程 / 入学 / 第一次接触××技术。",
      progress: 1 / 4,
    },
    {
      year: "20XX",
      title: "占位经历 1",
      text: "例如：某段实习 / 某个项目 / 某次比赛。",
      progress: 2 / 4,
    },
    {
      year: "20XX",
      title: "占位经历 2",
      text: "例如：入职某公司 / 发布某个产品。",
      progress: 3 / 4,
    },
    {
      year: "现在",
      title: "占位现状",
      text: "例如：当前在做的事情、接下来想做的事。",
      progress: 1,
    },
  ],
};
