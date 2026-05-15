# Vibe Coding CUC · 课程门户网站

一个用 Astro + Tailwind CSS 搭建的极简课程资料门户。
所有内容都是纯 Markdown,加新课只需丢一个 `.md` 文件。

> 课程定位:**AI 时代的产品创造课**。8 节课,面向大一非计算机专业学生。

---

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发(默认 http://localhost:4321)
npm run dev

# 生产构建
npm run build

# 预览生产版本
npm run preview
```

需要 Node.js 18+。推荐 Node 20 或 22(开发用的就是 22)。

---

## 文件结构

```
src/
├── content/courses/      ← 8 节课的 markdown 文件,改这里!
├── config/site.ts        ← 站点配置(本周课号、导航、站名)
├── components/           ← 复用组件
├── layouts/              ← 页面布局
├── pages/                ← 路由(文件即路由)
└── styles/global.css     ← 全局样式 + Tailwind 主题色
public/                   ← 静态资源(favicon 等)
```

---

## 日常维护:三个最常见的操作

### 1. 切换"本周课程"

打开 [`src/config/site.ts`](src/config/site.ts),改 `currentWeek` 这一行:

```ts
currentWeek: "02",  // 改成本周课号即可
```

首页"本周课程"卡片和导航栏"快速访问"下拉会自动更新。

### 2. 更新某节课的 PPT / 文档 / 素材链接

打开对应的课程 markdown,只改头部 frontmatter:

```yaml
---
id: "01"
ppt:
  preview: "https://your-real-ppt-online-link"   # ← 改这里
  download: "https://your-real-ppt-download"     # ← 改这里
docUrl: "https://feishu.cn/docs/your-real-doc"   # ← 改这里
materialsUrl: "https://pan.your-real-link"       # ← 改这里
---
```

保存即生效(开发模式下页面自动刷新)。

### 3. 添加新课程

在 `src/content/courses/` 新建一个 `.md` 文件,复制现有任一课程作为模板即可。
**不需要改任何代码** —— 网站会自动发现新文件并生成对应页面、首页卡片、提示词聚合。

frontmatter 必填字段:

```yaml
---
id: "09"                          # 唯一,字符串("01" - "99")
title: "课程标题"
motto: "本节心法一句话"
duration: "4 学时"
ppt:
  preview: "..."                  # PPT 在线预览链接
  download: "..."                 # PPT 网盘下载链接
docUrl: "..."                     # 教学飞书文档链接
materialsUrl: "..."               # 素材包网盘链接
tasks:
  basic: "基础任务描述"
  intermediate: "进阶任务描述"
  advanced: "挑战任务描述"
prompts:                          # 可选,但建议提供
  - title: "提示词标题"
    content: |
      多行提示词内容...
---

可选的正文 Markdown,会显示在提示词下方。
```

类型校验由 [`src/content/config.ts`](src/content/config.ts) 自动完成,字段写错会在构建时报错。

---

## 部署

### Vercel(推荐)

1. 把项目推到 GitHub
2. 在 [vercel.com](https://vercel.com) 用 GitHub 登录
3. New Project → 选这个仓库 → Deploy
4. 不需要任何配置,Vercel 会自动识别为 Astro 项目

每次 `git push` 都会自动重新部署。

### Cloudflare Pages

1. 推到 GitHub
2. Cloudflare Dashboard → Pages → Create → Connect to Git
3. Build command: `npm run build`
4. Build output directory: `dist`

---

## 用 Vibe Coding 的方式持续迭代这个网站

这个网站本身就是用 vibe coding 做的,你也可以继续这样维护它。把这一节当作课程的"第 0 课"。

### 工具准备

打开 Trae / Cursor / Claude Code,把整个项目目录扔给它。

### 高频迭代场景与提示词模板

**场景 1:加一个新功能(比如学生评论区、课程进度条)**

```
我正在维护一个 Astro 课程网站,项目结构在 README.md 里。
我想在每个课程详情页底部加 [你的想法]。
1. 告诉我需要新建/修改哪些文件
2. 给出完整代码
3. 解释怎么测试
保持现有 Tailwind 风格和品牌色(brand-600 蓝色)。
```

**场景 2:改视觉风格**

```
帮我把整个网站的强调色从蓝色 (#2563eb) 改成 [新颜色]。
具体改 src/styles/global.css 里的 brand 色阶变量,
其他文件用的都是 brand-50/100/500/600/700/900 这些 token,无需改动。
请给我 6 个色阶值,要保证可访问性(WCAG AA)。
```

**场景 3:加一个新页面**

```
帮我新增一个 /announcements 页面,展示课程公告。
要求:
- 公告内容用 src/content/announcements/*.md 管理
- 每条公告有标题、日期、正文
- 列表页倒序按日期排列
- 仿照现有 prompts.astro 的风格
按现有项目的 content collection 模式实现,记得更新 src/content/config.ts。
```

**场景 4:碰到 bug 或想优化**

```
[贴上错误信息或截图]
项目用的是 Astro 5 + Tailwind v4 + 静态站点。
告诉我:
1. 这个问题大概是什么原因
2. 怎么修
3. 怎么避免下次再犯
```

### 维护原则

- **小步迭代**:一次只改一个东西,改完先 `npm run build` 确认能构建
- **不删除 / 重写**:你不知道某段代码为什么存在时,先问 AI "这段在做什么",不要直接删
- **本地先看**:任何改动先 `npm run dev` 在本地确认,再 push

---

## 技术栈

| 用途 | 选择 | 理由 |
|---|---|---|
| 框架 | [Astro 5](https://astro.build) | 默认零 JS,加载快,内容站首选 |
| 样式 | [Tailwind CSS v4](https://tailwindcss.com) | 原子化 CSS,改样式不用写新文件 |
| 内容 | Astro Content Collections + Markdown | 类型安全,无 CMS |
| 代码高亮 | Shiki(Astro 内置) | 高质量,零配置 |
| 图标 | 内联 SVG(Lucide 样式) | 无依赖,体积最小 |
| 排版 | `@tailwindcss/typography` | Markdown 正文样式 |

---

## License

课程内容版权归课程作者所有。
站点代码可自由参考、复用,无需署名。
