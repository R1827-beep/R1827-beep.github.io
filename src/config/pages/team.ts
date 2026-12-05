/**
 * 团队页文案（路由 "/team"）。
 * ------------------------------------------------------------
 * 包含：团队介绍、成员卡片、团队项目。
 * 直接编辑下面的数组即可增删成员/项目。
 *
 * ⚠️ 全部为占位内容，待替换，见根目录 TODO-补充信息清单.md / 补充信息表格.md。
 */

export const teamMeta = {
  seo: {
    title: "团队",
    description: "我的团队介绍与团队项目。（占位文案，待替换）",
  },
  hero: {
    titleMuted: "我们的",
    title: "团队",
    description: "（占位文案）一支一起做项目的小团队：介绍我们是谁、在做什么、一起做过什么。",
  },
  intro: {
    eyebrowLabel: "团队介绍",
    title: "我们是谁",
    paragraphs: [
      "【占位段落 1】介绍团队背景：团队名称、来自哪里、成立/组队的原因。",
      "【占位段落 2】介绍团队方向：大家共同感兴趣的技术/领域，平时怎么协作。",
    ],
    highlight: "【占位高亮句】用一句话概括团队的目标或口号。",
  },
  members: {
    title: "团队成员",
    description: "（占位文案）以下是团队成员的简介，替换为真实信息即可。",
    items: [
      {
        name: "Richard SU",
        role: "队长 / 开发",
        bio: "【占位简介】一句话介绍：负责什么、擅长什么。",
        tone: "#c8defb",
      },
      {
        name: "占位成员二",
        role: "占位角色（如：设计）",
        bio: "【占位简介】一句话介绍：负责什么、擅长什么。",
        tone: "#c5eeec",
      },
      {
        name: "占位成员三",
        role: "占位角色（如：产品）",
        bio: "【占位简介】一句话介绍：负责什么、擅长什么。",
        tone: "#d1c3fb",
      },
      {
        name: "占位成员四",
        role: "占位角色（如：运营）",
        bio: "【占位简介】一句话介绍：负责什么、擅长什么。",
        tone: "#f3f8e0",
      },
    ],
  },
  projects: {
    title: "团队项目",
    description: "（占位文案）我们一起做过/正在做的项目。",
    items: [
      {
        name: "占位团队项目一",
        description: "【占位描述】例如：一起开发的××，解决了××问题，我负责××部分。",
        tech: ["占位技术 1", "占位技术 2"],
        link: "https://example.com",
        repo: "https://github.com/R1827-beep",
        tone: "#c8defb",
      },
      {
        name: "占位团队项目二",
        description: "【占位描述】再来一个团队项目的简介。",
        tech: ["占位技术 1", "占位技术 2"],
        link: "https://example.com",
        repo: "https://github.com/R1827-beep",
        tone: "#c5eeec",
      },
    ],
  },
};
