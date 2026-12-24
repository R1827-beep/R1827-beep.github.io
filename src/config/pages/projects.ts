/**
 * 作品页文案（路由 "/projects"）。
 * ------------------------------------------------------------ 
 * 每个作品/项目一张卡片，直接编辑数组即可增删。
 * link / repo 为 null 时不显示对应链接（等有真实链接再补）。
 * 内容来源：Richard SU 补充信息表格（2026-12-05）。
 */

export const projectsMeta = {
  seo: {
    title: "作品",
    description: "我做过的一些项目与作品：小程序、网页游戏、AR 导览等。",
  },
  hero: {
    titleMuted: "我的",
    title: "作品展示",
    description:
      "用 AI 和代码做温暖的产品：从校园场景到海洋保护，从深圳的鸟到水下森林。",
  },
};

export const projects = [
  {
    name: "鸟圳 · 深圳本土鸟类养成",
    description:
      "一款记录深圳本土鸟类的养成小游戏，让同学在玩里认识黑脸琵鹭与白鹭。程序现放在 Swift Playgrounds 的「我的 App」里。",
    tech: ["小程序", "Swift Playgrounds", "养成玩法", "科普内容"],
    highlight: "腾讯微光黑客松 · 两天两夜从 0 到 1",
    link: null,
    repo: null,
    image: "/images/projects/niaozhen-brochure-front.jpg",
    imageAlt: "鸟圳三折页：深圳鸟类科普小程序游戏，Hack Doooooog 舰队出品",
    tone: "#c8defb",
  },
  {
    name: "深圳海草床网页游戏",
    description:
      "用互动游戏认识海草床「水下森林」，把海洋保护讲给更多人听。",
    tech: ["HTML/CSS/JS", "网页交互"],
    highlight: "WAIC UP! 香港科学园展出",
    link: "https://r1827-beep.github.io/seagrass-city/",
    repo: null,
    image: "/images/projects/seagrass-simulation-title.jpg",
    imageAlt: "海草床退化模拟游戏标题画面：海草床退化模拟 · A City's Choice",
    tone: "#c5eeec",
  },
  {
    name: "像素沙盒游戏",
    description:
      "一款像素沙盒游戏，我负责与 WorkBuddy 对话推演机制：资源循环、成长曲线与重复可玩性。",
    tech: ["游戏机制设计", "WorkBuddy", "沙盒玩法"],
    highlight: "腾讯 × 河套学院科创夏令营",
    link: "https://game.y1-xiaoxiao.top",
    repo: null,
    image: "/images/projects/tencent-loop-demo.jpg",
    imageAlt: "深圳河套学院 × 腾讯展示 game.zbcc.top 游戏联机体验",
    tone: "#d1c3fb",
  },
  {
    name: "明湾校园 AR 实景导览",
    description: "让入校访客跟着手机走遍校园的沉浸式导览。",
    tech: ["WebAR", "3D", "定位"],
    highlight: "服务校园开放日与新生",
    link: null,
    repo: null,
    image: "/images/projects/mingwan-devtools-home.png",
    imageAlt: "明湾学校小程序首页预览（微信开发者工具）：校园工具箱快捷入口——校园地图、生活服务、常用信息、AR 漫游",
    tone: "#f3f8e0",
  },
  {
    name: "双语泳池预约系统",
    description: "中英双语泳池预约，方便外籍师生使用。",
    tech: ["小程序", "双语 i18n"],
    highlight: "校园场景真实落地",
    link: null,
    repo: null,
    image: "/images/projects/swimbook-home-preview.png",
    imageAlt: "泳安智约 / SwimBook 小程序首页预览（微信开发者工具）：泳道容量与预订数据",
    tone: "#c8defb",
  },
];
