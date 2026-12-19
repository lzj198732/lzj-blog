---
title: "为什么把博客从 Cloudflare Tunnel 迁到 Pages"
date: "2026-12-19"
description: "Tunnel 适合暴露内网服务，但静态内容放在 Pages 边缘节点更快、更稳，也不占用家宽上行。"
---

之前博客走 Cloudflare Tunnel，每个请求都要从 Cloudflare 边缘回源到家里的机器，速度受家宽上行和跨境链路影响很大，高峰时明显卡顿。

## 两者的区别

- **Tunnel**：访客 → Cloudflare 边缘 → 隧道长连接 → 家里的源站。每次都要回源，依赖源机器在线和上行带宽。
- **Pages**：静态文件直接部署到 Cloudflare 边缘，就近返回，不回源、不占家里上行，天然带缓存和 HTTP/3。

## 迁移结论

静态内容就该放 Pages；Tunnel 只留给必须内网访问的私有服务，比如 NAS、后台管理界面。
