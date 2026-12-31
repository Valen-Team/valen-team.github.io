---
slug: open-skydive-0.6.1
title: "Open Skydive 0.6.1 — 欢迎页一键体验、一行命令安装与应用内更新、macOS 辅助功能及 skydive_verify"
description: "Open Skydive 0.6.1 新增欢迎页离线一键体验与麦克风检测、已配置用户直达悬浮控制栏、一行命令安装/Homebrew/应用内更新、macOS 单脑辅助功能控件元数据可选共享、单双脑连续键盘输入合并确认，以及 skydive_verify MCP 验收工具。"
date: 2026-12-18T08:18:15Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.1"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1
---

## 本次更新亮点

- **欢迎页一键体验与悬浮控制栏直达：** 首次启动打开全新欢迎页，点 **一键体验** 即可免密钥、免桌面权限观看画布换配色、改标题并圈出收藏；**设置语音** 内置本机 6 秒音量条检测与麦克风设备切换；**连接真实桌面** 默认选中 **OpenAI**（亦可切至 **DeepSeek** 或 **自定义服务**，并支持直接勾选 **只标注，不操作**）。已配置视觉模型的用户下次启动直接进入悬浮控制栏，启动与解锁过程不自动截屏或录音。
- **一行终端命令安装、Homebrew 与应用内更新：** 支持通过 `install.sh`（macOS / Linux）、Homebrew Cask（`valen-team/skydive/open-skydive`）或 PowerShell `install.ps1`（Windows）一行命令校验 SHA-256 后安装；可写安装目录支持在 **设置 → 检查更新** 中校验 SHA-256 并一键重启更新。
- **macOS 辅助功能混合规划与单双脑连续输入授权：** macOS **单脑**视觉模式新增会话级可选开关 **共享可见控件信息（辅助功能）**（仅发送工作区内可见控件标签、角色与归一化坐标，不读取输入框正文与密码字段，可通过 `SKYDIVE_AX_TREE=0` 禁用），每次控件点击均需逐次确认并在落点前执行实时 AX `hitTest` 校验。**合并确认连续键盘输入**（默认关闭，提示当前获批应用）现同时支持 **单脑** 与 **双脑** 文字任务，并新增断点暂停/恢复、有界自纠错以及 `shift+enter`、`primary+x` 与横向滚动（`dx`）。
- **`skydive_verify` MCP 工具、`doctor --json` 与跨平台加固：** `desktop/mcp.mjs` 新增只读结果核验工具 `skydive_verify`（返回 `verified` / `failed` / `uncertain`）与 JSON-RPC 取消通知处理；`doctor` 支持 `--json` 输出并在设置页展示修复提示；增强中英文停顿后改口等待、OCR 并发去重，以及 Windows 虚拟桌面 `SendInput` 与 UIPI 接管稳定性。

## 下载与校验

macOS（Apple 芯片 `.dmg` / `.pkg` 与 Homebrew Cask）、Windows x64（`.exe`）、Linux x64（`.deb` / 便携版 `.tar.gz`）、单文件离线 HTML 与 `SHA256SUMS.txt` 见 [v0.6.1 GitHub Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1)。一行安装命令、SHA-256 校验与 macOS 首次打开步骤见[安装包与系统权限](/valen-skydive/start/packaging/)。
