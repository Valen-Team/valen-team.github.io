---
slug: open-skydive-0.4.1
title: "Open Skydive 0.4.1 预览版 — 单/双脑模式、全双工本地语音与 MCP"
description: "Open Skydive 0.4.1 引入基于 Valen-Decision 的单脑/双脑视觉模式、本机全双工流式语音、多服务商接入与零依赖 MCP 服务。"
date: 2026-12-16T13:59:34Z
tags: [open-skydive]
product: Open Skydive
version: "0.4.1"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.1
---

## 本次更新亮点

- **启动页可选单脑或双脑：** **单脑**由一个视觉模型直接规划；**双脑**默认叠加 **Valen-Decision 4B**，独立复核语音意图、无标记截图点击定位、操作风险与可见结果。
- **首屏直达离线练习画布：** 启动即可进入练习画布，无需 API 密钥或桌面权限。
- **本机全双工流式语音：** 通过 Sherpa ONNX 以 10 ms 分片在本机实时识别语音，支持边说边规划执行以及任务中「改口」（`Revise:`）。原 Gemini Live 与 OpenAI Realtime 音频直连已移除。
- **更多服务商与诊断工具：** 新增 Anthropic Claude、OpenRouter、Ollama 与 LM Studio 原生配置选项，以及 `npm run doctor` 环境检查命令。
- **Coding Agent MCP 服务：** 内置零依赖 stdio 服务（`desktop/mcp.mjs`），提供 6 个工具（`skydive_observe`、`skydive_locate`、`skydive_decide`、`skydive_annotate`、`skydive_act`、`skydive_stop`）与带令牌校验的本机回环桥。

## 下载与文档

安装包见 [v0.4.1 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.1)，详细配置见[模型、单双脑与隐私](/valen-skydive/start/models-and-privacy/)。
