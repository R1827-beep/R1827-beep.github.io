/**
 * 博客页面文案（路由 "/blog" 和 "/blog/[slug]"）。
 * ------------------------------------------------------------
 * 文章本体在 src/content/blog/*.mdx – 这里是文章页面周边的文字：
 * 标题、分类标签、订阅区和按钮文案。
 */
import { siteConfig } from "@/config/site";

export const blogPage = {
  seo: {
    title: "博客",
    description: "记录我的想法、技术和项目进展。（占位文案，待替换）",
  },
  hero: {
    title: "博客\n文章",
    description: "记录我的想法、技术和项目进展。（占位文案，待替换）",
  },
  /**
   * Category tabs. The first one shows every post; the others match the
   * `category` field in the post frontmatter.
   */
  categories: ["全部", "随笔", "技术", "项目"],
  filterLabel: "按分类筛选文章",
  latestTitle: "最新文章",
  /** Posts shown in the grid before "Load more posts". */
  pageSize: 6,
  loadMore: "加载更多文章",
  empty: "该分类下还没有文章。",
  newsletter: {
    title: "订阅我的新文章",
    description: "每月一封邮件，随时退订。",
    label: "邮箱地址",
    placeholder: "you@example.com",
    button: "订阅",
    success: "订阅成功！请留意下一封邮件。",
    error: "请输入有效的邮箱地址。",
  },
};

export const postPage = {
  breadcrumb: { label: "博客", href: "/blog" },
  breadcrumbLabel: "面包屑导航",
  tocTitle: "本页目录",
  shareTitle: "分享",
  /** {url} and {title} are replaced with the post URL and title. */
  share: [
    { label: "in", name: "Share on LinkedIn", href: "https://www.linkedin.com/sharing/share-offsite/?url={url}" },
    { label: "X", name: "Share on X", href: "https://x.com/intent/post?url={url}&text={title}" },
  ],
  copyLink: { name: "复制链接", copied: "链接已复制" },
  authorTitle: "作者",
  writtenBy: "作者",
  tagsLabel: "标签",
  related: {
    eyebrow: { label: "相关文章", tone: "violet" as const, icon: "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z" },
    title: "相关博客",
    viewAll: { label: "查看全部", href: "/blog" },
    /** Posts per page and the most page buttons shown. */
    count: 3,
    maxPages: 5,
    paginationLabel: "相关文章分页",
    pageLabel: "页",
  },
  publisher: siteConfig.name,
};
