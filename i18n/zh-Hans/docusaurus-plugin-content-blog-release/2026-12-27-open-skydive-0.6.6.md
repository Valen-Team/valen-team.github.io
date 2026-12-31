---
slug: open-skydive-0.6.6
title: "Open Skydive 0.6.6 — 悬浮胶囊、Skywing 桌面伙伴、应用级隐私与本机文档处理"
description: "全新悬浮胶囊、步骤抽屉与原创 Skywing 桌面伙伴，支持应用级允许/仅观察/排除隐私规则与窗口遮挡、本机 Excel/CSV/Word/PPT/PDF 预览另存、日历草稿与 .ics 导出、巴西葡萄牙语界面、私有 IPC MCP 自动发现与空闲自动更新提示。"
date: 2026-12-27T13:00:00Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.6"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.6
---

## 本次更新

- **悬浮胶囊、步骤抽屉与 Skywing 桌面伙伴。** 可将控制栏收窄为轻巧的悬浮胶囊，实时展示当前动作、语音转写、内联审批卡与一键**停止**按钮，展开步骤抽屉查看记录，或使用**只教我 / 单步提示**获取只读操作指引；可选开启原创 **Skywing** 桌面伙伴（浅色/深色主题、指针避让与点击穿透）。顶部支持直接切换简体中文、英文、西班牙语与巴西葡萄牙语。
- **应用级隐私与零端口私有 MCP。** 可为每个本机应用设置**允许**、**仅观察**或**排除**，被排除的敏感窗口会自动遮挡并拦截截图、辅助功能、OCR、实时语音和 MCP 访问；分享诊断报告前可预览脱敏结果。本机 MCP 自动发现默认切为当前用户私有的 Unix 套接字（macOS/Linux）或命名管道（Windows），不开任何 TCP 监听端口。
- **本机文档与日历工具。** 在设置中按需安装独立 Python 运行环境后，即可在本机处理电子表格（`.xlsx`/`.csv`）、Word、PowerPoint 和 PDF 文件，修改前展示预览并在确认后另存副本，绝不覆盖原件；日历与提醒草稿支持预览后导出 `.ics` 或在 macOS 上直接写入。
- **语音、控制与更新。** 支持执行中随时改口、在已授权输入框恢复被打断的输入，以及语音包断点续传；已安装的 Apple 芯片 Mac、Windows x64 与 Linux x64 版本空闲时支持一键**更新并重启**、推迟 24 小时（**稍后**）或**跳过本版**（Ubuntu DEB 升级通过系统授权完成）。

## 下载安装

Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证。**Windows x64 EXE 尚未签名**（SignPath 证书仍在审核），打开前请先对照 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.6/SHA256SUMS.txt) 核对校验和，若 SmartScreen 提示请选择**「更多信息 → 仍要运行」**。Linux x64 可选 Debian / Ubuntu DEB 或适用于 X11 的便携包。详见[安装包与系统权限](/zh-Hans/valen-skydive/start/packaging/)和[全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.6)。
