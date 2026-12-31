---
slug: open-skydive-0.6.5
title: "Open Skydive 0.6.5 — 指向并说话、Qwen3-ASR 离线语音、内置 MCP 与 Sonnet 4.6"
description: "按住全局快捷键指向控件即可离线点击或拖放，新增 838 MB Qwen3-ASR 0.6B 高精度离线语音包、设置面板直连 Qwen Live、安装包内置 --skydive-mcp 与 /mcp 注册，以及原生 Anthropic 默认切换至 claude-sonnet-4-6。"
date: 2026-12-24T15:00:00Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.5"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5
---

## 本次更新

- **指向操作与离线语音。** 按住全局按住说话快捷键并将鼠标指向具名控件，说出“点击这个”或“把这个拖到那里”，无需截图或调用模型即可预览并确认点击或拖放；新增可选 `838 MB` Qwen3-ASR 0.6B + Silero VAD 离线语音包（支持 `auto/zh/en/hi/pl` 与拼音热词）；本次会话开启 Turbo 后，单条已完成的离线语音指令在核对收件人与内容一致后可自动发送一次。
- **设置与模型更新。** 在设置中直接配置、测试并加密保存 [Qwen Live](/zh-Hans/valen-skydive/start/models-and-privacy/#qwen-live)，按本机硬件推荐本地视觉模型，并将原生 Anthropic 默认模型更新为 `claude-sonnet-4-6`。
- **内置 MCP 与桌面工作流。** 安装包现内置 `--skydive-mcp` 启动器与 `/mcp` 客户端注册（Codex / Cursor，见 [MCP 指南](/zh-Hans/valen-skydive/start/mcp/)），支持 `skydive_observe` 帧增量、Wayland 急停快捷键核验后的指针控制，以及 `/budget`、`/undo`、`/watch`、`/window`、`/handoff`、`/dictate`、`/ask`、`/rewrite`、`/app`、`/prefs`、九宫格定位、示范录制与只读步骤历史。
- **稳定性改进。** 改进中英文打断与改口识别、macOS 微信 Qt 剪贴板安全粘贴回退、更新下载超时中止以及 Windows Authenticode 校验链路。

## 下载安装

Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证。**Windows x64 EXE 尚未签名**（SignPath 证书仍在等待签发），系统可能提示风险或阻止安装，打开前请对照 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt) 核验完整性。Linux x64 可选 Debian / Ubuntu 安装包或适用于 X11 的便携包。详见[安装包与系统权限](/zh-Hans/valen-skydive/start/packaging/)和[全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5)。
