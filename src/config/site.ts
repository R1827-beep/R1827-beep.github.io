/**
 * Site-wide settings.
 * ------------------------------------------------------------
 * 个人站点全局配置：站名、导航、页脚、社交链接、主按钮。
 * 各页面的文案在 src/config/pages/*.ts。
 *
 * ⚠️ 待补充：姓名、邮箱、社交链接、GitHub 主页等都是占位符，
 * 见根目录 TODO-补充信息清单.md。
 */

export type NavLink = {
  label: string;
  href: string;
};

export type FooterColumn = { title: string; links: NavLink[] };

const year = new Date().getFullYear();
/** TODO: 换成你的真实姓名/昵称 */
const name = "Richard SU";
const legalName = "Richard SU";

export const siteConfig = {
  name,
  legalName,
  /** Public URL – set `site` in astro.config.mjs (or the SITE_URL env var). */
  url: (import.meta.env.SITE ?? "https://r1827-beep.github.io").replace(/\/$/, ""),
  /** Default title for the home page and pages without their own title. */
  title: "Richard SU · Young Builder｜眼里有星光，脚下踏坦途",
  description:
    "Richard SU（苏炜超）的个人网站：用 AI 和代码做温暖产品的少年创客。Stay true. Stay curious. Flow like the sea.",
  
  email: "032002@mingwanschool.org.cn",
  locale: "zh_CN",

  /** Main call to action, used in the header and mobile menu. */
  cta: { label: "联系我", href: "mailto:032002@mingwanschool.org.cn" },

  /** Hero 区的次要按钮：指向 GitHub 主页。TODO: 换成真实链接。 */
  liveDemo: { label: "GitHub", href: "https://github.com/R1827-beep" },

  nav: {
    /** Header links. */
    main: [
      { label: "关于我", href: "/about" },
      { label: "作品", href: "/projects" },
      { label: "团队", href: "/team" },
      { label: "博客", href: "/blog" },
      { label: "知识库", href: "/docs/" },
    ],
    /** Links in the "Pages" dropdown – every page in the template. */
    pages: [
      { label: "首页", href: "/" },
      { label: "关于我", href: "/about" },
      { label: "作品", href: "/projects" },
      { label: "团队", href: "/team" },
      { label: "博客", href: "/blog" },
      { label: "知识库", href: "/docs/" },
      { label: "隐私政策", href: "/privacy-policy" },
      { label: "服务条款", href: "/terms-of-service" },
    ],
    /** Label of the dropdown button in the header. */
    pagesLabel: "页面",
  },

  footer: {
    columns: [
      {
        title: "站点",
        links: [
          { label: "关于我", href: "/about" },
          { label: "作品", href: "/projects" },
          { label: "团队", href: "/team" },
          { label: "博客", href: "/blog" },
          { label: "知识库", href: "/docs/" },
        ],
      },
      {
        title: "联系",
        links: [
          { label: "GitHub", href: "https://github.com/R1827-beep" },
          { label: "Email", href: "mailto:032002@mingwanschool.org.cn" },
        ],
      },
      {
        title: "法律",
        links: [
          { label: "隐私政策", href: "/privacy-policy" },
          { label: "服务条款", href: "/terms-of-service" },
        ],
      },
    ] satisfies FooterColumn[],
    copyright: `© ${year} ${legalName}`,
    /** Template credit in the footer. Remove it or point it at your own studio. */
    credit: { label: "Template by Wavespace →", href: "https://www.wavespace.agency" },
  },

  socials: [
    { label: "GitHub", href: "https://github.com/R1827-beep" },
    { label: "X (Twitter)", href: "https://x.com/" },
  ] satisfies NavLink[],
} as const;

export type SiteConfig = typeof siteConfig;
