/**
 * Site-wide configuration.
 * Edit `currentWeek` each week to switch which course is featured on the homepage
 * and the "quick access" dropdown.
 */
export const siteConfig = {
  name: "Vibe Coding CUC",
  tagline: "AI 时代的产品创造课",
  description: "面向大一非计算机专业学生的自然语言编程实践课程",
  url: "https://vibecoding-cuc.example.com",

  // Change this to switch the "本周课程" feature on the homepage.
  // Must match a course `id` in src/content/courses/*.md (use "01" - "08").
  currentWeek: "01",

  nav: [
    { label: "课程目录", href: "/courses" },
    { label: "提示词速查", href: "/prompts" },
    { label: "资源", href: "/resources" },
    { label: "作品展", href: "/showcase" },
    { label: "课程介绍", href: "/about" },
  ],
};

export type SiteConfig = typeof siteConfig;
