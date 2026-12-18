---
title: 开张：这个博客怎么写、怎么发
date: 2026-12-18
description: 写作流程备忘：新建文章、本地预览、推送发布，以及发之前的脱敏检查。
tags: [meta, 写作]
---

这篇是给自己看的操作手册，以后忘了怎么发文章就回来翻。

## 新建一篇文章

```powershell
npm run new -- "Entra Connect 同步排障记录"
```

会在 `src/content/posts/` 下生成一个带日期前缀的 Markdown 文件，frontmatter 已经填好。默认 `draft: true`，本地能看到，发布时不会出现。

## 本地预览

```powershell
npm run dev
```

打开 `http://localhost:4321`，保存文件后页面自动刷新。

## 发布

把 `draft` 改成 `false`，然后：

```powershell
git add .
git commit -m "post: Entra Connect 同步排障记录"
git push
```

GitHub Actions 大约一分钟后完成部署。

## 发之前检查

> 截图是最容易漏的地方。内网 IP、主机名、租户 ID、用户 UPN、证书指纹，放大看一遍再发。

- 内网地址统一换成 `10.0.0.0/8` 里的虚构段，域名换成 `corp.example`
- 日志里的用户名、邮箱打码
- HTB / 靶场只写已退役的机器
