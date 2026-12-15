---
title: "分析证据与实现边界"
description: "Open Skydive 的公开行为对照、REA 静态检查记录与独立实现边界说明。"
---

# 分析证据与实现边界

Open Skydive 参考 [OpenAI Skydive 公开介绍](https://openai.com/index/meet-skydive/) 与 [交互指南](https://learn.chatgpt.com/codex/features/skydive) 独立实现，并使用 [REA 7.1.0](https://github.com/morluto/rea/releases/tag/rea-agents-7.1.0) 记录公开产物的静态目录、Apple bundle 与 Mach-O 信息。项目不包含任何 OpenAI 可执行文件、素材、私有协议、凭据或原始源码，与 OpenAI 无隶属关系。

## 公开行为与独立实现对照

| 公开行为 | Open Skydive 实现 |
| --- | --- |
| 语音或文字随时改指令 | 本地流式语音识别（Sherpa ONNX）或公开 Realtime 音频；新请求取消旧动作队列。 |
| 人工输入即时接管 | 鼠标移动或外部键盘输入打断执行，需显式恢复；停止立即作废待确认项；一秒内双击 **Esc** 退出控制。 |
| 屏幕可视化引导 | 穿透式透明叠加层支持绘制标签、圆框、矩形、箭头与路径；「只标注，不操作」拒绝执行真实输入。 |
| 持续观察 | Realtime 在收音和任务期间按变化采样画面；Responses 每次决策采样一帧；文字模式发送本地 OCR 文本框或练习画布结构。 |
| 敏感操作确认 | 桌面点击、输入、快捷键与拖拽默认需确认；导航与滚动可通过本地快捷指令执行并遵循确认策略。 |

## 静态检查摘要

对公开发布的 macOS arm64 分发包（`26.1212.21740`，外层 ZIP SHA-256 `ffde48e78773064dd022d03b3e2403a935cad306ffc6437ca4a39e9385e28103`，内层可执行文件 SHA-256 `c6dfa0abf5501b8c53484a120be7c5f487249180c50e381c9316dc7205dcf172`）的静态核查记录：

| 证据项 | 观察结果 | 范围说明 |
| --- | --- | --- |
| REA 目录清单 | 嵌套应用包含原生可执行文件、`Info.plist` 与 `LiveKitWebRTC.framework`。 | 仅对解包普通文件与目录做静态检查。 |
| REA Apple 图谱 | macOS 应用根目录含嵌套 framework 与 `Contents/MacOS` 可执行候选。 | 仅反映包结构。 |
| REA 函数入口表 | Mach-O 声明 77,221 个函数入口。 | 仅统计静态入口数，不推断性能或调用链。 |
| 元数据字符串 | 出现 `ScreenCaptureKit`、`LiveKitWebRTC` 路径及 `PhysicalInputMonitor`、`DesktopDrawingOverlay`、`HeldInputRelease` 等符号名。 | 用于指导测试覆盖；运行时行为按公开交互指南独立设计。 |

在本地对解包目录 `$SKY` 复现 REA 静态清单：

```sh
rea inspect-artifact "$SKY" --detail summary --evidence_output "$PWD/inventory.json" --json
rea inspect-macho-function-starts "$SKY/Contents/MacOS/Skydive" --json
```

Open Skydive 的流式传输、安全校验、模型接入与时序控制均基于公开 API 与开源本地运行时独立实现。
