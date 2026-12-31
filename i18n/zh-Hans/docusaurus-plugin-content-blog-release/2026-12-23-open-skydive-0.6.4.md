---
slug: open-skydive-0.6.4
title: "Open Skydive 0.6.4 — 暂停后先追问，再确认下一步"
description: "实时任务暂停后可以先追问，继续前再看最新画面并确认下一步。新增 Qwen Live、Windows 输入中断核对和波兰语听写。两种 Mac 安装包均已签名并通过 Apple 公证。"
date: 2026-12-23T06:48:28Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.4"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.4
---

## 本次更新

打断实时任务后，可以先问「刚才点了什么？」。回答期间任务保持暂停。你可以修改任务、停止，或者继续。选择继续时，应用会重新查看屏幕，请你确认下一步动作。

- **Windows 输入恢复**。批准单次文字输入时，可以选择在本机核对进度。在支持的控件中点击[继续执行](/valen-skydive/start/quickstart/#recovery)，核对缺少的文字后再批准补写。
- **语音与视觉模型**。[千问实时会话](/valen-skydive/start/models-and-privacy/#qwen-live)支持文字和麦克风输入，Windows 还提供模拟语音。可选多语言包新增波兰语听写。现在可以测试自定义视觉端点，并按 Codex 模型选择推理强度。
- **桌面操作**。启用了快脑风险复核的双脑模式也可开启[仅本次生效的 Turbo](/valen-skydive/start/models-and-privacy/#approval)。本次还改进了窗口焦点、快捷键冲突处理和控件定位。

## 下载安装

Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证。**Windows x64 的 EXE 尚未签名**，SignPath 证书仍在等待签发。系统可能提示风险或阻止安装。打开前请核对 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.4/SHA256SUMS.txt)。校验和只能验证文件完整性，无法验证发布者身份。

Linux x64 可选 Debian / Ubuntu 安装包或适用于 X11 的便携包。详见[安装包与系统权限](/valen-skydive/start/packaging/)和[全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.4)。
