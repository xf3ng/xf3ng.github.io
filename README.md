# nightshift.log

基于 Astro 从零手写的个人技术博客，部署到 GitHub Pages。

设计参照老式行式打印机的绿条连续纸：文章列表是交替的浅绿条带，两侧有链轮孔；链接和批注用红铅笔色。支持亮色/暗色，跟随系统并可手动切换。

## 功能

- Markdown 写文章，frontmatter 校验（标题、日期、标签、草稿）
- 首页、文章归档（按年分组）、标签页、站内搜索（无第三方服务）、关于页、404
- 文章页：右侧目录并高亮当前章节、代码块复制按钮、标题锚点、阅读时长、上一篇/下一篇
- RSS（`/rss.xml`）、sitemap、Open Graph
- 可选 Giscus 评论
- 字体本地托管，不依赖 Google Fonts，国内访问不会卡在字体加载上

## 第一次上线

**1. 本地跑起来**（需要 Node.js 22.23.4 及以上，Windows 可用 `winget install OpenJS.NodeJS`）

```powershell
npm install
npm run dev        # 打开 http://localhost:4321
```

**2. 改个人信息**：只需要编辑 `src/config.ts`（网址、博客名、名字、GitHub、证书列表）。关于页的自我介绍在 `src/pages/about.astro`。

**3. 推到 GitHub**

```powershell
git init
git add .
git commit -m "init blog"
git branch -M main
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

**4. 打开 Pages**：在仓库的 Settings → Pages → Build and deployment → Source 里选 **GitHub Actions**。之后每次 push 到 main 都会自动部署，进度在仓库的 Actions 标签页查看。

如果仓库里原来有别的内容，建议先把旧内容挪到一个分支备份，再推这个项目。

## 日常写作

```powershell
npm run new -- "文章标题" english-slug   # slug 可省略；中文标题会直接用中文做路径
npm run dev                               # 预览（草稿也可见）
```

把 frontmatter 里的 `draft` 改成 `false` 后提交推送即可发布。

```yaml
---
title: "Entra Connect 同步排障记录"
date: 2026-12-20
updated: 2026-12-22     # 可选
description: "一句话摘要，会显示在列表和搜索结果里"
tags: [entra, 排障]
draft: false
---
```

图片放在 `public/images/`，文中用 `![说明](/images/xxx.png)` 引用。

## 写作约定

- `> 引用块` 会渲染成左侧红线的“批注”，适合放踩坑提醒
- 二级、三级标题会进入目录，所以层级尽量保持清楚
- 代码块写明语言（如 ```powershell），会显示语言标签并高亮

## 目录结构

```
src/
  config.ts              站点信息，改这里
  content/posts/         文章（.md）
  layouts/Base.astro     公共页眉页脚、主题切换
  components/            文章列表、评论
  pages/                 各页面路由
  styles/global.css      全部样式；顶部是颜色与字号变量
scripts/new-post.mjs     新建文章脚本
.github/workflows/       自动部署
```

## 改样式

颜色和字号都定义在 `src/styles/global.css` 顶部的 `:root`（亮色）和 `:root[data-theme='dark']`（暗色）里，改变量即可整体生效。

## 开评论（可选）

1. 仓库 Settings → General → Features 里打开 Discussions
2. 在 GitHub 上安装 giscus app，并授权给这个仓库
3. 在 https://giscus.app 填入仓库名，拿到 `repoId` 和 `categoryId`
4. 填进 `src/config.ts` 的 `GISCUS`，推送后文章底部就会出现评论区

## 自定义域名（可选）

在 `public/` 下新建 `CNAME` 文件写入域名，在 DNS 里加 CNAME 记录指向 `你的用户名.github.io`，然后把 `src/config.ts` 里的 `url` 改成新域名。
