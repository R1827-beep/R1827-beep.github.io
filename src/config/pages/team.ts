/**
 * 团队页文案（路由 "/team"）。
 * ------------------------------------------------------------ 
 * 内容来源：Richard SU 补充信息表格（2026-12-05）。其余成员待补。
 */

export const teamMeta = {
  seo: {
    title: "团队",
    description: "超牛公司 · 一群想用技术做点真东西的少年。",
  },
  hero: {
    titleMuted: "我们的",
    title: "团队",
    description: "超牛公司 · 一群想用技术做点真东西的少年。",
  },
  intro: {
    title: "我们是谁",
    paragraphs: [
      "我们在明湾和各类 PBL、黑客松里认识，因为都想把想法做成能跑的产品而聚在一起。",
      "关注 AI 应用、海洋保护与校园场景；分工做事、认真复盘，也接受落选。",
    ],
    highlight: "敢想，更敢动手试错。",
  },
  members: {
    title: "团队成员",
    description: "更多伙伴介绍补充中。",
    items: [
      {
        name: "苏炜超 Richard Su",
        role: "发起人 / 产品与 AI",
        bio: "把想法变成能用的东西。",
        tone: "#c8defb",
      },
    ],
  },
  projects: {
    title: "团队项目",
    description: "我们一起做过和正在做的项目。",
    items: [
      {
        name: "深圳海草床网页游戏",
        description: "海洋保护互动科普，用互动游戏认识海草床「水下森林」。",
        tech: ["HTML/CSS/JS", "网页交互"],
        link: null,
        repo: null,
        tone: "#c5eeec",
      },
      {
        name: "明湾校园 AR 实景导览",
        description: "校园沉浸式导览，让入校访客跟着手机走遍校园。",
        tech: ["WebAR", "3D", "定位"],
        link: null,
        repo: null,
        image: "/images/projects/mingwan-miniprogram-toolbox.png",
        imageAlt: "明湾学校小程序「校园工具箱」与 AR 漫游截图",
        tone: "#d1c3fb",
      },
    ],
  },
};
