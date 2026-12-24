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
        name: "鸟圳 · 深圳本土鸟类养成",
        description:
          "腾讯微光黑客松两天两夜的团队作品：一款记录深圳本土鸟类的养成小游戏，让同学在玩里认识黑脸琵鹭与白鹭。程序现放在 Swift Playgrounds 的「我的 App」里。",
        tech: ["小程序", "Swift Playgrounds", "养成玩法", "科普内容"],
        link: null,
        repo: null,
        image: "/images/projects/niaozhen-brochure-front.jpg",
        imageAlt: "鸟圳三折页封面：深圳鸟类科普小程序游戏，Hack Doooooog 舰队出品",
        tone: "#c8defb",
      },
      {
        name: "天然植物仿生水基多糖超滑材料",
        description:
          "深圳零一学院 Talent Youth Pi 夏令营小组研究（成员：Ryan Zhang、Richard Su，导师 Prof. Jianing Wu）：从罗勒籽与莼菜粘液提取水基超滑凝胶，甘油-水体系调黏度、茶多酚抑菌（MIC 0.001%–0.01%），面向肠胃镜等体内设备的安全润滑方案，获「技术黑马 Tech Pioneer Award」。",
        tech: ["材料科学", "仿生", "实验设计"],
        link: null,
        repo: null,
        image: "/images/projects/x-institute-super-slippery.jpg",
        imageAlt: "零一学院研究海报：天然植物仿生水基多糖超滑材料",
        tone: "#c5eeec",
      },
      {
        name: "像素沙盒游戏",
        description:
          "腾讯 × 河套学院科创夏令营团队科普项目，2D 开放世界沙盒：元素发现、合成、卡牌对战与联机体验。我负责与 WorkBuddy 对话推演机制：资源循环、成长曲线与重复可玩性。",
        tech: ["游戏机制设计", "WorkBuddy", "沙盒玩法", "联机"],
        link: "https://game.y1-xiaoxiao.top",
        repo: null,
        image: "/images/projects/tencent-loop-demo.jpg",
        imageAlt: "深圳河套学院 × 腾讯展示 game.zbcc.top 游戏联机体验",
        tone: "#d1c3fb",
      },
    ],
  },
};
