/**
 * 作品页文案（路由 "/projects"）。
 * ------------------------------------------------------------
 * 每个作品/项目一张卡片。直接编辑下面的数组即可增删项目。
 *
 * ⚠️ 全部为占位内容，待替换，见根目录 TODO-补充信息清单.md。
 */

export const projectsMeta = {
  seo: {
    title: "作品",
    description: "我做过的一些项目与作品展示。（占位文案，待替换）",
  },
  hero: {
    titleMuted: "我的",
    title: "作品展示",
    description: "（占位文案）这里展示我做过的一些项目：应用、网站、游戏、开源贡献等。",
  },
};

export const projects = [
  {
    name: "占位项目一：明湾学校小程序",
    description:
      "【占位描述】例如：基于微信云开发的校园服务小程序，包含地图、预约、资讯等模块，支持中英双语。",
    tech: ["微信小程序", "云开发", "i18n"],
    link: "https://example.com",
    repo: "https://github.com/R1827-beep",
    tone: "#c8defb",
  },
  {
    name: "占位项目二：泳安智约",
    description:
      "【占位描述】例如：泳池预约系统，中英双语界面，覆盖预约管理与通知流程。",
    tech: ["Web 应用", "预约系统", "中英双语"],
    link: "https://example.com",
    repo: "https://github.com/R1827-beep",
    tone: "#c5eeec",
  },
  {
    name: "占位项目三：网页游戏 Demo",
    description:
      "【占位描述】例如：基于 Phaser + React 的网页小游戏，Roguelite 玩法。",
    tech: ["Phaser", "React", "游戏开发"],
    link: "https://example.com",
    repo: "https://github.com/R1827-beep",
    tone: "#d1c3fb",
  },
  {
    name: "占位项目四：个人知识库",
    description:
      "【占位描述】例如：基于 Starlight 的个人知识库，整理学习笔记与技术文档。",
    tech: ["Astro", "Starlight", "Markdown"],
    link: "https://example.com",
    repo: "https://github.com/R1827-beep",
    tone: "#f3f8e0",
  },
];
