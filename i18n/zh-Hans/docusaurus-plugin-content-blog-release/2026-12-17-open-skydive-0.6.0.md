---
slug: open-skydive-0.6.0
title: "Open Skydive 0.6.0 — 首页模型配置、网址直达与连续输入合并确认"
description: "Open Skydive 0.6.0 支持在首页配置 DeepSeek、OpenAI 或自定义 Responses/Chat Completions 服务，新增本地快捷直达网址与单脑连续键盘输入合并确认，并加固高分屏截图、MCP 与语音包重装。"
date: 2026-12-17T09:21:49Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.0
---

## 本次更新亮点

- **首页配置模型与自定义服务：** 首页可直接选择 **DeepSeek**、**OpenAI**（`gpt-6.1-terra`、`gpt-6-luna`、`gpt-6.2-sol` 或手动输入模型 ID）或 **自定义服务**（支持 **Responses** 与 **Chat Completions**）。DeepSeek、OpenAI 与自定义 Chat Completions 使用内置测试图验证视觉通路，不会截取桌面；公网地址需用 HTTPS，本机与内网 IP 允许 HTTP（明文传输）。
- **网址直达浏览器：** 开启桌面控制和本地快捷指令后，输入 `在 Edge 打开 https://example.com` 等明确指令会直接调用已安装的浏览器，省去模型定位地址栏的步骤。
- **连续键盘输入合并确认（默认关闭）：** 可在 **语音与操作选项** 中为 **单脑** 文字任务开启。点击 **允许连续输入** 后，当前指令可在同一前台应用内连续输入文字、全选及使用 Tab / 方向键；每次点击、按 Enter 或需复核动作仍须单独确认，切换应用、新指令或手动接管都会重置授权。
- **稳定性加固：** 改善高分屏截图并在无法确定主屏时安全停止；切换主规划模型时保留独立决策服务配置；重装时自动修复残缺语音包；更可靠地处理中断的 MCP 请求。

## 下载与校验

macOS（Apple 芯片 `.dmg` / `.pkg`）、Windows x64（`.exe`）、Linux x64（`.deb` / 便携版 `.tar.gz`）、单文件离线 HTML 与 `SHA256SUMS.txt` 见 [v0.6.0 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.0)。校验命令与 macOS 首次打开步骤见[安装包与系统权限](/valen-skydive/start/packaging/)。
