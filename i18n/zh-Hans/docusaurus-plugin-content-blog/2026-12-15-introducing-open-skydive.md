---
slug: introducing-open-skydive
title: "发布 Open Skydive：支持本地语音、OCR 与视觉引导的可打断桌面 Agent"
description: "通过语音或文字在桌面上查找、标注与填表。常用指令本地执行，点击前高亮确认，移动鼠标即可随时接管。"
authors: [valen]
tags: [agents, release]
image: /img/valen-skydive/chromium-search-zh.gif
release: open-skydive-0.3.0
---

**Open Skydive** 现已正式开源，成为与 Valen-Decision、Roller 并列的万澜第三个核心项目。你可以用语音或文字在桌面上查找、圈选标注和填写表单——常用快捷指令完全在本地执行，每次点击前高亮位置等待确认，移动鼠标就能立即接管。

<!-- truncate -->

![在 Chromium 里查找“日落山脊”，再圈出集合时间 17:40](/img/valen-skydive/chromium-search-zh.gif)

## 核心设计

- **常用指令本地直达**：`向下滚动`、`再滚一点`、`在本页查找`、`切换到下一个标签页`、`圈出 500,500` 等单步指令在本地执行，零模型调用；安装 Tesseract 后，带引号的文字定位（如 `圈出“Save note”`）也可在本地完成。
- **视觉引导与执行前确认**：透明穿透叠加层在屏幕上直接画圈、标字，可开启「只标注，不操作」纯引导模式。输入、快捷键、拖拽与 OCR 点击默认逐项确认，OCR 点击在鼠标到位后还会二次核验标签唯一性。
- **随时接管**：执行中移动鼠标或点击控制条外即可暂停，一秒内双击 **Esc** 退出桌面控制。
- **灵活接入模型与透明隐私**：支持完全离线的「本地指令」与可选本地 Sherpa ONNX 中英语音包，也可按需连接 **Gemini Live**、**DeepSeek 视觉**、**DeepSeek Flash**（本地 OCR + 文本）或 OpenAI 兼容服务，清晰展示每种模式发送的数据范围。

## 关键实测

- **快速本地点击**：Linux X11 隔离环境下确认到点击中位耗时从 v0.2.0 的 **352.3 毫秒**降至 v0.3.0 的 **58.8 毫秒**，0.4.0 预览版进一步降至 **25.9 毫秒**（12/12 命中）。
- **同画面 OCR 复用**：同一画面二次读取耗时由 **278.7 毫秒**降至 **0.09 毫秒**（不含截屏）。
- **文字路径对比视觉路径**：在带文字按钮的测试图上，本地 OCR + `deepseek-v4.1-flash` 中位耗时 **594 毫秒**（5/5 命中），较直接传图（**2,328.5 毫秒**，4/5 命中）快 3.9 倍。

## 开始使用

- 阅读 [Open Skydive 完整文档](/zh-Hans/valen-skydive/)
- 下载 [v0.3.0 三平台安装包](/zh-Hans/valen-skydive/start/packaging/) 或体验单文件离线练习画布
- 访问 [GitHub 仓库](https://github.com/Valen-Team/open-skydive)
