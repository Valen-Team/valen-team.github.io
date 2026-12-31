---
slug: open-skydive-0.5.0
title: "Open Skydive 0.5.0 — 中文语音停顿改口、Windows 高分屏与焦点修复"
description: "Open Skydive 0.5.0 支持中文语音停顿续说与中途改口，全面加固 Windows 高分屏截图与输入焦点处理，新增语音包下载镜像选项与 80 秒双语产品演示。"
date: 2026-12-17T04:03:38Z
tags: [open-skydive]
product: Open Skydive
version: "0.5.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.5.0
---

## 本次更新亮点

- **中文语音连贯切分与自纠错：** 说「随后」「然后再」等连接词后停顿可保持上下文不断句，中文指令中途改口时自动作废旧目标而不丢失已完成步骤。
- **Windows 高分屏与输入焦点加固：** 修复原生截图 DPI 感知、`windowsHide` 与中止信号处理，改进 `Control.restore` 窗口激活与 `GetGUIThreadInfo` 焦点读取，并加固 OCR、doctor 与语音安装子进程环境。
- **可选语音包镜像测速：** 启动前设置 `SKYDIVE_GITHUB_MIRRORS=auto`（或自定义 HTTPS 前缀 / `SKYDIVE_VOICE_URL`）即可在 GitHub 较慢时并行测速并逐源校验 SHA-256。
- **macOS 与视觉坐标修复：** 修复视觉截图坐标对齐与 macOS 工作区变更处理，并补充清晰的 Gatekeeper 首次打开指引。
- **80 秒双语演示与技术报告：** 发布中英文 80 秒有声产品演示（[中文 MP4](https://github.com/Valen-Team/open-skydive/releases/download/v0.5.0/open-skydive-demo-zh.mp4) · [英文 MP4](https://github.com/Valen-Team/open-skydive/releases/download/v0.5.0/open-skydive-demo-en.mp4)）与 [Open Skydive 技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf)。

## 下载与校验

macOS（Apple 芯片 `.dmg` / `.pkg`）、Windows x64（`.exe`）、Linux x64（`.deb` / 便携版 `.tar.gz`）、单文件离线 HTML 与 `SHA256SUMS.txt` 见 [v0.5.0 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.5.0)。校验命令与 macOS 首次打开步骤见[安装包与系统权限](/valen-skydive/start/packaging/)。
