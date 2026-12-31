---
slug: open-skydive-0.6.3
title: "Open Skydive 0.6.3 — 安装包内置离线语音、免 Key 桌面试用、全局按住说话、离线控件编号、逐步教学、保存工作流、OpenAI Realtime 与 30 项公开基准"
description: "Open Skydive 0.6.3 在发行版安装包中直接内置 134 MB 中英离线语音包，新增 macOS 首次原生权限引导与按项重新授权、免 Key 真实桌面滚动预演、不抢焦点的全局按住说话、跨平台本地控件读取（macOS AX / Windows UIA / Linux AT-SPI）、1–48 离线控件编号、西班牙语界面、可选多语言 Whisper Base + Silero VAD 语音包、可选 OpenAI Realtime、逐步教学、参数化保存工作流、实验性后台检索、四意图模型连接与 Codex 登录引导、NVIDIA NIM 预设、Gemini 4 / gemini-helium 默认配置及 30 项公开基准套件。"
date: 2026-12-20T15:02:22Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.3"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.3
---

## 本次更新亮点

- **安装包内置离线语音、可选多语言 Whisper 与西班牙语界面：** 发行版安装包现默认内置 `134 MB` Apache-2.0 中英流式 Zipformer 语音包，断网即可开箱使用（支持设置页 **导入离线归档** 及打包参数 `--with-voice`）；新增可选 `198 MB` MIT **Whisper Base + Silero VAD** 多语言离线语音包（`bn`、`hi`、`auto`）、完整**西班牙语**界面与本地语音指令，以及语音下载进度可见与可选镜像重试。
- **macOS 首次原生权限引导、免 Key 真实桌面试用与全局按住说话：** 全新 macOS 首次启动引导支持原生辅助功能/录屏权限弹窗、权限变更自动刷新、按项重新授权以及从 Finder 启动时查找 `codex` / Node.js；新增 **无需账号，试用真实桌面**（先在透明叠加层零输入预演，再按需执行一次可逆滚动并附带 **向上滚动（恢复原位）**）及默认关闭的**全局按住说话（不抢焦点）**（macOS / Linux X11 默认 `CommandOrControl+Shift+Space`，Windows 默认 `CommandOrControl+Alt+Space`，支持自定义快捷键，按 `Esc`、锁屏、休眠或超时 60 秒自动取消）。
- **跨平台本地 AX 隔离、1–48 离线控件编号、逐步教学与保存工作流：** 将 **允许在本地读取控件（辅助功能）** 与模型 AX 共享严格分离，并在 macOS AX 之外补齐只读 **Windows UIA** 与 **Linux AT-SPI** 采集器（物理 Windows / Linux 真机验证待实测）；新增 `1`–`48` 离线**控件编号**（`CommandOrControl+Shift+G` /「显示编号」）与同名控件消歧、**只标注，不操作**多步教学（等待界面可见变化自动推进，支持 **继续引导**）、参数化**保存工作流**（`{{参数名}}`、JSON 导入导出、语义重锚定，且 Turbo 下发送/高风险步骤仍强制确认），以及默认关闭的**实验性后台浏览器检索**（无登录临时隔离浏览器，逐次审批目标域名与查询词）。
- **四意图模型连接、OpenAI Realtime、Gemini 4 / NVIDIA NIM 与 30 项公开基准：** 模型配置重组为四意图卡片（**使用 ChatGPT 账号**并支持手动触发 SHA-256 校验的官方 Codex CLI 准备与隔离 `HOME`、**使用 API Key**、只读 **连接已有本机服务**与 **自定义端点**）；新增默认关闭的原生 WebSocket **OpenAI Realtime** 实时语音（`wss://api.openai.com/v1/realtime`，经 `AudioCoordinator` 互斥，共享画面需单独确认）、**NVIDIA NIM** 视觉预设、**Gemini 4 / `gemini-helium`** 默认配置（启用 `LOW`/`MINIMAL` 推理档）、OpenAI 预设默认 `low` 推理档，以及 30 项按证据来源分层的公开基准套件（`tools/benchmark-suite.mjs`，自动化覆盖由 v0.6.2 的 16/30 提升至 30/30）。

## 下载与校验

macOS（Apple 芯片 `.dmg` / `.pkg` 与 Homebrew Cask）、Windows x64（`.exe`）、Linux x64（`.deb` / 便携版 `.tar.gz`）、单文件离线 HTML 与 `SHA256SUMS.txt` 见 [v0.6.3 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.3)。一行安装命令、SHA-256 校验、语音包/Codex 离线边界与 macOS 首次打开步骤见[安装包与系统权限](/valen-skydive/start/packaging/)。
