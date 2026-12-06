/**
 * 关于我页面文案（路由 "/about"）。
 * ------------------------------------------------------------ 
 * 页面上的所有文字都在这里；组件在 src/components/about/。
 * 内容来源：Richard SU 补充信息表格（2026-12-05）。
 */
import { siteConfig } from "@/config/site";
import { eyebrowIcons } from "@/config/pages/shared";

export const meta = {
  title: "关于我",
  description:
    "Richard SU（苏炜超）的个人介绍：深圳明湾学校创校生，用 AI 和代码做温暖产品的少年创客。",
};

export const hero = {
  titleMuted: "你好，我是",
  title: "苏炜超 Richard Su",
  description:
    "深圳明湾学校创校生。四岁开始练武术，也一直在和一位「通晓万象、神通百变的魔法师」打交道——它就是 AI。我用它做小程序、做游戏、做导览，也用它学着提出更好的问题。",
  primary: { label: "联系我", href: siteConfig.cta.href },
  secondary: siteConfig.liveDemo,
};

export const story = {
  eyebrow: { label: "我的故事", icon: eyebrowIcons.question, tone: "lime" as const },
  paragraphs: [
    "我和这位 AI 魔法师的第一次相遇，是 DeepSeek；最早用它画插画、做动画，像推开一只流光溢彩的万花筒。真正让我沉进科创世界的，是今年用 Codebuddy 和元宝，亲手把想法变成便利大家的小程序。",
    "我们为校园做了 AR 实景导览，让每一位入校访客都能走遍校园；做了双语泳池预约系统，方便外籍师生。最让我热血的，是今夏腾讯微光黑客松：我和队友昼夜奋战两天两夜，做出科普小程序「鸟圳」——一款记录深圳本土鸟类的养成小游戏。当看到同学借着我们的代码认识黑脸琵鹭、白鹭，我忽然懂了：看似冰冷的字符，也能架起人与自然温柔相通的桥。",
    "在深圳河套学院科创夏令营，我和团队做一款像素沙盒游戏。我负责的那一环很特别：不是写代码，而是和 WorkBuddy 反复对话——聊资源怎么循环、玩家为什么愿意再来一局、规则会不会被玩坏。一遍遍追问、推翻、重来，我才明白游戏机制的本质是「设计人的选择」，而 AI 是最好的陪练：它不会替我做决定，却能帮我更快看清一个想法站不站得住。",
    "初学编程那天，我请它帮我写贪吃蛇，程序却频频报错，急得我手足无措，一度吐槽这位魔法师「根本不靠谱」。直到夜深人静时调试，一切竟顺畅无比。那一刻我醒悟：AI 是一面敏锐通透的镜子，纵使知识浩瀚、运算神速，却格外依赖我们清晰准确的表达。想驾驭 AI，光有逻辑不够，精准提问与流畅表达，同样是那把钥匙。",
  ],
  highlight:
    "AI 可以演算奔赴星辰大海的轨道，但决定飞船驶向何方、我们为何奔赴远方的，永远是人类心底滚烫的热爱与初心。",
  photos: [
    { src: "/images/about/robotics-workshop.jpg", alt: "在科创工坊组装机器人装置" },
    { src: "/images/about/mingwan-founding-student.jpg", alt: "明湾学校「时光邮筒」前的创校生合影" },
  ],
};

/** 技能/特质卡片图标：48×48 网格描边路径，画在彩色底板上。 */
export const values = {
  eyebrow: { label: "技能与兴趣", icon: eyebrowIcons.hourglass, tone: "sky" as const },
  title: "我擅长的和",
  titleMuted: "我感兴趣的",
  items: [
    {
      title: "AI 应用",
      text: "DeepSeek · 元宝 · Codebuddy，把一句话想法变成能跑的产品。",
      tile: "#c8defb",
      icon: "M24 33c-6-4-10-7.5-10-12 0-3.3 2.5-6 5.5-6 2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.7 5.5 6 0 4.5-4 8-10 12Z",
    },
    {
      title: "编程开发",
      text: "小程序 + 网页 + AR，双语场景实践，深圳本土题材。",
      tile: "#d1c3fb",
      icon: "M14 17.5c0-1.7 1.3-3 3-3h14c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9l-5 4v-4c-1.7 0-3-1.3-3-3v-9Z",
    },
    {
      title: "武术",
      text: "四岁起坚持训练，抗压与专注力的来源。",
      tile: "#c5eeec",
      icon: "m20 24 3 3 5-6m-4-7 9 3.5V23c0 5.5-4 9.5-9 11-5-1.5-9-5.5-9-11v-5.5l9-3.5Z",
    },
    {
      title: "音乐与表达",
      text: "明湾交响乐团萨克斯首席；英文演讲，敢说也敢被听。",
      tile: "#f3f8e0",
      icon: "M14 33c0-4 3-7 7-7s7 3 7 7m0-17.7c1.8.5 3 2 3 3.7s-1.2 3.2-3 3.7m2 3.6c2.4.9 4 3.4 4 6.7M21 23a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    },
  ],
};

export const history = {
  eyebrow: { label: "我的经历", icon: eyebrowIcons.grid, tone: "violet" as const },
  title: "个人时间线",
  description: "从习武启蒙到 WAIC UP! 的一些里程碑。",
  start: 1,
  autoplay: 3,
  labels: {
    region: "个人里程碑",
    prev: "上一个节点",
    next: "下一个节点",
  },
  milestones: [
    {
      year: "2018",
      title: "习武启蒙",
      text: "四岁开始系统训练，练出迎难而上的韧性。",
      progress: 1 / 6,
    },
    {
      year: "2025",
      title: "进入明湾",
      text: "成为深圳明湾学校创校生，认下校训「明德自由，奔流不息」。",
      progress: 2 / 6,
    },
    {
      year: "2026",
      title: "与魔法师同行",
      text: "从 DeepSeek 到 Codebuddy，做出 AR 校园导览、双语泳池预约系统。",
      progress: 3 / 6,
    },
    {
      year: "2026",
      title: "微光黑客松",
      text: "两天两夜做出「鸟圳」，让同学认识深圳的鸟。",
      progress: 4 / 6,
    },
    {
      year: "2026",
      title: "河套学院夏令营",
      text: "入选腾讯 × 河套学院科创夏令营，和团队做像素沙盒游戏，负责与 WorkBuddy 对话、推演游戏机制。",
      progress: 5 / 6,
    },
    {
      year: "2026",
      title: "WAIC UP! 香港科学园",
      text: "带上「深圳海草床」网页游戏，做深港之间的 young bridge。",
      progress: 1,
    },
  ],
};
