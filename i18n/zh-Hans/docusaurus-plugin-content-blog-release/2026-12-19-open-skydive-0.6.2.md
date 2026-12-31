---
slug: open-skydive-0.6.2
title: "Open Skydive 0.6.2 — 蓝色虚拟指针、三档审批、本机模型自动发现、Codex CLI、Gemini Vision/Live 与 MCP 自动发现"
description: "Open Skydive 0.6.2 支持选择副屏或框选工作区并用蓝色虚拟指针预览目标，新增每次询问/智能审批/仅本次生效的 Turbo 三档审批，支持 Ollama 与 LM Studio 本机发现、Gemini Vision、Codex CLI 规划、本机语音预热与离线播报、可选 Gemini Live、系统托盘与按住说话、Wayland 门户标注及本机 MCP 自动发现。"
date: 2026-12-19T10:31:44Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.2"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.2
---

## 本次更新亮点

- **多屏/选区共享与蓝色虚拟指针：** 可选择目标显示器或框选工作区，规划期间由透明叠加层上的蓝色虚拟指针标出目标；在 macOS、Windows 和 X11 上，点击时短暂借用系统光标并在未接管时自动归位，支持自动避让浮动控制面板（`movePanel`），且跟踪中的窗口移出共享范围后会立即停止操作并提示重选。
- **三档审批策略与硬安全底线：** 新增 **每次询问**（`always`）、**智能审批（推荐）**（`smart`，自动执行经核验的低风险步骤；双脑自动点击还需复核方在无标记原图上独立定位一致且判定低风险，键入需单独核验）与 **Turbo（仅本次生效）**（`turbo`，仅限单脑，可按文字指令自动发送普通单行消息）。三档均强制确认语音发送、群发或含密钥草稿、删除、支付、发布、授权、终端命令、敏感输入框、危险快捷键及多行输入；macOS 单脑流式 AX 在 `v0.6.2` 起按当前审批档位放行已核验低风险控件点击。
- **本机模型自动发现、Gemini Vision 与 Codex CLI：** 支持在欢迎页或设置页一键扫描本机 `127.0.0.1:11434`（Ollama）与 `127.0.0.1:1234`（LM Studio）并用内置蓝方块图片校验视觉能力；支持本机识别密钥前缀（对 `sk-` 等共用前缀在测试前提示确认接收方）；新增 **Gemini Vision**（`GEMINI_API_KEY`，默认 `gemini-2.5-flash`）与隔离只读 **Codex（本机 CLI）** 规划器（通过 `codex app-server` 发送截图与任务上下文并消耗账号额度，禁用外部工具、MCP、网页搜索与本地历史记录）。
- **语音预热、离线播报、可选 Gemini Live、托盘/按住说话、Wayland 与 MCP 自动发现：** 支持后台预热本机 Sherpa-ONNX 语音模型（`SKYDIVE_SPEECH_WARMUP=0` 可关闭）、12 秒本地短语转写自测、可选离线语音播报（支持耳机模式开口打断）、按需开启的 **Gemini Live** 实时语音（共享画面需另行授权）、系统托盘常驻与面板内按住说话（PTT）、Linux Wayland XDG Desktop Portal 标注（附源码版 AppImage 打包目标与只读 Linux AT-SPI 采集器基础），以及按需开启的本机 MCP 桥接自动发现（`bridge.json`、`--status`、`--print-config`、`SKYDIVE_MCP_BRIDGE_ONLY=1` 与 `skills/open-skydive/SKILL.md`）。

## 下载与校验

macOS（Apple 芯片 `.dmg` / `.pkg` 与 Homebrew Cask）、Windows x64（`.exe`）、Linux x64（`.deb` / 便携版 `.tar.gz`）、单文件离线 HTML 与 `SHA256SUMS.txt` 见 [v0.6.2 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.2)。一行安装命令、SHA-256 校验与 macOS 首次打开步骤见[安装包与系统权限](/valen-skydive/start/packaging/)。
