---
slug: open-skydive-0.3.0
title: "Open Skydive 0.3.0 — Mac、Windows 与 Linux 上更快的本地桌面动作"
description: "Open Skydive 0.3.0 发布三平台安装包，将 Linux X11 确认到点击中位耗时降低 83%，并新增本地快捷指令与语音模型常驻缓存。"
date: 2026-12-15T07:58:27Z
tags: [open-skydive]
product: Open Skydive
version: "0.3.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0
---

## 重点更新

- **三平台桌面安装包**：提供 Apple 芯片 macOS（`.dmg`、`.pkg`）、Windows x64（`.exe`）和 Linux x64（`.deb`、便携版 `.tar.gz`）安装包，以及单文件离线练习画布（`open-skydive.html`）。见[安装包与系统权限](/zh-Hans/valen-skydive/start/packaging/)。
- **更快的本地 X11 点击**：普通目标直接定位将 Linux X11 隔离环境下确认到点击的中位耗时从 v0.2.0 的 352.3 毫秒降至 v0.3.0 的 58.8 毫秒（12/12 命中），同时保留落点核验与人工接管。见[性能测试](/zh-Hans/valen-skydive/reference/performance/)。
- **本地快捷指令与追问滚动**：`向下滚动`、`新建标签页`、`在本页查找`、`切换到下一个标签页` 等单步指令直接在本地执行，零模型调用，并支持 15 秒内用 `再滚一点` 微调滚动。
- **本地语音常驻缓存**：关闭麦克风后将 Sherpa ONNX 语音模型在内存中保留最多 45 秒，Debian 包中二次开启就绪耗时从 4,282 毫秒降至 1 毫秒以内。

## 桌面实录

- **语音改期（26 秒）**：[中文](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-zh.mp4) · [English](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-en.mp4) · [原始桌面录像](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-full.mp4)
- **跨窗口比价（25 秒）**：[中文](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-zh.mp4) · [English](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-en.mp4) · [原始桌面录像](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-full.mp4)

## 下载与源码运行

在 [v0.3.0 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0) 获取对应安装包和 `.sha256` 校验文件，或从源码启动：

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci && npx install-electron && npm start
```
