---
slug: open-skydive-0.6.7
title: "Open Skydive 0.6.7 — 桌面控制可靠性升级、任务断点恢复与工作流本地演练"
description: "区分「已发出操作」与「已验证结果」并暂停无进展循环，支持按需保存暂停任务以重启恢复与复用摘要，支持工作流导入预览与本地演练，Whisper 语音包新增葡萄牙语，并修复 Windows 目标窗口复核、语音打断清理及文档与日历边界问题。"
date: 2026-12-28T07:10:39Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.7"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7
---

## 本次更新

- **更可靠的桌面控制。** 区分「已发出操作」与「已验证结果」，多次尝试仍无进展时自动暂停，任务停止或改口后丢弃过期动作；Windows 会在发送输入前重新核对目标窗口。
- **任务断点恢复与摘要复用。** 可按需开启本地保存，重启应用后继续之前暂停的任务；也可单独保存任务摘要，由你决定何时附带到新任务中。
- **工作流预览与本地演练。** 导入工作流前可预览变更，导出时可仅勾选需要的部分，并用示例值在本地演练已保存步骤；macOS 的实验性多步后台工作流需要显式批准。
- **语音、文档与日历修复。** 停止播报时更可靠地清理待播音频，离线听写保留标点与词典词条前后的单词边界，可选 Whisper 语音识别器新增葡萄牙语支持。文档与日历工具修复了筛选后的公式引用、重复表头、CSV 日期排序和日历时区偏移等问题；文档运行环境更新失败时会保留原有可用版本。

## 从 v0.6.6 升级

打开 **设置 → 检查更新**，在空闲时按提示升级；也可退出应用后用对应的 v0.6.7 安装包直接覆盖旧版（请保留用户数据目录）。Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证；Ubuntu DEB 升级需要系统授权。

SignPath 正式证书仍在审核，**Windows x64 EXE 尚未签名**。打开前请对照 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) 核对校验和（仅能验证文件完整性，无法确认发布者身份），若 SmartScreen 提示请选择**「更多信息 → 仍要运行」**。详见[安装包与系统权限](/zh-Hans/valen-skydive/start/packaging/)和[全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7)。
