---
slug: open-skydive-0.4.0
title: "Open Skydive 0.4.0 — 夜航现场练习、语音包安装引导与连接测试"
description: "Open Skydive 0.4.0 新增夜航现场互动练习场景、应用内语音包安装引导、模型连接测试，并进一步降低 X11 点击延迟与本地 OCR 复用耗时。"
date: 2026-12-15T12:10:49Z
tags: [open-skydive]
product: Open Skydive
version: "0.4.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.0
---

## 本次更新亮点

- **夜航现场（Moon Beat）练习场景：** 内置海报编辑（支持导出可编辑 `.excalidraw` 文件）、剧场选座与音乐控制台互动练习，桌面端与在线画布均可免密钥体验。
- **语音包安装引导：** 应用内直接下载并 SHA-256 校验约 134 MB 的本机中英文 Sherpa ONNX 语音识别模型。
- **内置模型连接测试：** 在共享屏幕前即可核验服务商地址与密钥，安装包与离线单文件 HTML 均随附 Apache 2.0 许可声明。
- **更低点击延迟与帧压缩：** 隔离 Linux X11 下审批到点击中位数由 59.1 ms 降至 **25.9 ms**（12/12 命中），相同画面 OCR 缓存复用降至 **0.09 ms**，Fast 模式无 OCR 截屏 JPEG 体积缩减 34%。

## 下载

安装包与 `.sha256` 校验文件见 [v0.4.0 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.0)，也可直接打开[在线交互画布](pathname:///open-skydive/demo/)体验。
