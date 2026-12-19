# 我的博客（Astro + Cloudflare Pages）

基于 Astro 的纯静态博客，部署在 Cloudflare Pages，每次推送代码自动构建发布。

## 本地开发

```bash
npm install
npm run dev      # 本地预览
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## Cloudflare Pages 构建配置

- **框架预设（Framework preset）**：Astro
- **构建命令（Build command）**：`npm run build`
- **输出目录（Build output directory）**：`dist`
- **Node 版本**：默认即可（Astro 5 要求 Node 18+）

## 写新文章

在 `src/posts/` 新建一个 `.md` 文件，文件名即文章链接：

```yaml
---
title: "文章标题"
date: "2026-12-19"
description: "一句话摘要，显示在首页。"
---
正文用 Markdown 书写。
```

保存后推送仓库，Cloudflare 会自动重新构建并上线。

## 自定义域名

绑定域名后，把 `astro.config.mjs` 里的 `site` 改成最终域名（例如 `https://blog.example.com`），用于生成正确的站点地址。
