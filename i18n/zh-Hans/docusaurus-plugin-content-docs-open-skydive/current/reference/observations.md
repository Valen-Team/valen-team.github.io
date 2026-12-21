---
title: "分析证据与实现边界"
description: "公开行为目标、REA 静态检查记录以及 Open Skydive 的独立开源重实现边界。"
---

# 分析证据与实现选择

我们以 2026 年 12 月 14 日公开发布的[产品公告](https://openai.com/index/meet-skydive/)与[交互指南](https://learn.chatgpt.com/codex/features/skydive)为可观测行为目标，并使用 [REA 7.1.0](https://github.com/morluto/rea/releases/tag/rea-agents-7.1.0) 完成静态包清点、Apple Bundle 结构与 Mach-O 检查。Open Skydive 不包含任何 OpenAI 可执行文件、素材、私有协议、凭据或原始源码。

## 静态检查记录

对照 Homebrew Cask `26.1212.21740` 校验了公开的 [arm64 分发包](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1212.21740.zip)：

- 外层 ZIP SHA-256：`ffde48e78773064dd022d03b3e2403a935cad306ffc6437ca4a39e9385e28103`
- 内层应用标识：`Skydive 26.1213.1002518`
- arm64 可执行文件 SHA-256：`c6dfa0abf5501b8c53484a120be7c5f487249180c50e381c9316dc7205dcf172`

| 证据项 | 观测内容 | 范围说明 |
| --- | --- | --- |
| REA 清单 `ev_2bfbb87c730949b2acdb9450a45b97d047416f3711b447573589ac46cd0defda` | 嵌套应用包含原生可执行文件、`Info.plist` 与 `LiveKitWebRTC.framework`。 | 仅解压常规文件与目录做静态分析，未重建符号链接或原始权限。 |
| REA Apple 图谱 `ev_95313247444f162dca568edee2abbedb8618ec3c3e3c20b1fc14a1ad1faec26a` | macOS 应用根目录含嵌套框架与 `Contents/MacOS` 可执行候选。 | 仅反映目录组织。 |
| REA 函数入口 `ev_cfcccb796610d07ff9013f4ddfa3cbb3a6b7f976601a2393e18967bc8c9181e1` | 可执行文件声明 77,221 个函数起始点。 | 仅为 Mach-O 表计数，不推演性能或调用路径。 |
| 本地元数据检查 | 偏移 `0x1e58`、`0x11c0` 出现 `ScreenCaptureKit` 与 `LiveKitWebRTC` 加载路径；可见符号名包含 `PhysicalInputMonitor`、`DesktopDrawingOverlay` 与 `HeldInputRelease`。 | 用于确定测试维度；运行时行为对照公开指南设计。 |

未观察过任何已登录的 Skydive 会话。

## 复现静态清点

在兼容 Node 运行时安装 REA CLI 后，将 `SKY` 指向本地 `ChatGPT.app/Contents/Resources/Skydive.app`：

```sh
rea inspect-artifact "$SKY" --detail summary --evidence_output "$PWD/inventory.json" --json
rea inspect-macho-function-starts "$SKY/Contents/MacOS/Skydive" --json
```

## Open Skydive 中的重实现边界

| 公开行为目标 | Open Skydive 实现方式 |
| --- | --- |
| 语音或文字下达并改口任务 | 本机流式语音识别（Sherpa ONNX）；稳定分句可在继续说话时提前起步，新指令或改口立即取消旧动作队列。 |
| 人工输入即时接管 | 鼠标活动或外部键盘输入立即中断执行，需显式恢复；停止使旧审批失效；1 秒内双击 `Esc` 退出桌面控制。 |
| 屏幕教学标注 | 穿透覆层绘制标签、圆圈、矩形、箭头与路径；**只标注，不操作** 模式拒绝一切操控动作。 |
| 连续画面观察 | 语音任务期间在本地维护最新采样帧；单独授权后 DeepSeek 视觉可在开麦时预先索引控件。 |
| 独立点击核验 | **双脑**模式使用无标记原图独立定位点击目标并评估风险（默认 Valen 4B，也可切换同一规划模型或自定义决策服务），不一致或超时即取消点击。 |
| 敏感操作确认 | 点击、打字、按键与拖拽默认需审批；滚动与导航类本地指令可直接执行。 |

架构与实测数据见[性能与全双工基准](/open-skydive/reference/performance/)，源码原文见 [`docs/observations.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/observations.md)。
