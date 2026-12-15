---
title: "Open Skydive"
slug: /
description: "说出或输入指令，在桌面上查找、标注和填表。常用指令在本机执行，点击前可核对位置，移动鼠标就能接管。"
mdx:
  format: mdx
---

# Open Skydive 文档

Open Skydive 是支持本地语音识别、本地 OCR 与视觉引导的可打断桌面 Agent。常用桌面快捷指令在本地直接执行，无需调用模型；涉及桌面点击与输入的操作均会在执行前高亮目标等待确认，移动鼠标即可随时接管。

![在 Chromium 里查找“日落山脊”，再圈出集合时间 17:40](/img/open-skydive/chromium-search-zh.gif)

*在 Chromium 里查找“日落山脊”，再圈出集合时间 17:40 — [看原速实录（10 秒）](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/chromium-search-zh.mp4)。本地指令 · 两次确认 · 零模型调用。*

<Cards>
<Card title="一键在线试玩" href="pathname:///open-skydive/demo/" icon="zap">直接在浏览器打开交互式练习画布，点击「运行示例」即可零下载体验，无需账号或密钥。</Card>
<Card title="快速上手与快捷指令" href="/zh-Hans/open-skydive/start/quickstart/" icon="rocket">三步体验浏览器画布、桌面标注、本地快捷指令与语音包。</Card>
<Card title="模型、隐私与源码构建" href="/zh-Hans/open-skydive/start/models-and-privacy/" icon="bot">接入 Gemini Live、DeepSeek 或 OpenAI 兼容服务，核对各模式发送的数据，或从源码运行构建。</Card>
<Card title="安装包与系统权限" href="/zh-Hans/open-skydive/start/packaging/" icon="list-checks">下载 v0.3.0 三平台安装包、核对 SHA-256 校验和与配置系统权限。</Card>
<Card title="性能测试" href="/zh-Hans/open-skydive/reference/performance/" icon="trophy">Linux X11 点击耗时、同画面 OCR 复用、本地语音判停与复测命令。</Card>
<Card title="测试与实录复现" href="/zh-Hans/open-skydive/reference/testing/" icon="database">自动化测试套件以及桌面与浏览器实录的完整复现脚本。</Card>
<Card title="分析证据与实现边界" href="/zh-Hans/open-skydive/reference/observations/" icon="book-open">公开行为对照、REA 静态检查记录与独立实现边界。</Card>
</Cards>

## 下载 v0.3.0

单文件练习画布与仓库源码为 **0.4.0 预览版**（新增一键运行示例和两个新模型入口）。已发布的 **v0.3.0** 桌面安装包内置 Electron 运行时、原生输入驱动与语音识别运行时，本地文字指令无需账号或 API Key。

| 平台 | 下载 v0.3.0 | 安装和验证范围 |
| --- | --- | --- |
| macOS · Apple 芯片 | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-mac-arm64.pkg) | 将应用拖入「应用程序」或运行安装器，任选一种。应用只有临时签名，未经 Apple 公证。 |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-windows-x64.exe) | 安装到当前用户目录。未签名，已检查包内容和模拟输入，尚未在 Windows 真机验证。 |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/open-skydive_0.3.0_amd64.deb) · [便携版](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/open-skydive-linux-x64.tar.gz) | 未签名。控制桌面需要 X11；Wayland 下可使用练习画布。 |
| 浏览器 | [一键在线试玩](pathname:///open-skydive/demo/) · [离线单文件 HTML](https://github.com/Valen-Team/open-skydive/blob/main/docs/open-skydive.html) | 直接在浏览器打开体验（或下载单文件本地打开），无需授予桌面权限即可体验海报指令。 |

[SHA-256 校验和](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/SHA256SUMS.txt) · [所有版本](https://github.com/Valen-Team/open-skydive/releases) · [GitHub 仓库](https://github.com/Valen-Team/open-skydive)

## 核心特性与实测

| 维度 | 能力 / 实测数据 |
| --- | --- |
| 快速单击 | Linux X11 隔离环境下从确认到点击中位数 **59.1 → 25.9 毫秒**，两组均命中 12/12 |
| 同画面 OCR 复用 | 同一画面首次识别 **278.7 毫秒**，完全一致复用 **0.09 毫秒**（不含截图） |
| 本地快捷指令 | `向下滚动`、`再滚一点`、`在本页查找`、`切换到下一个标签页` 均在本地执行，零模型调用 |
| 确认与接管 | 点击、输入、快捷键与 OCR 点击默认需确认；移动鼠标或一秒内双击 **Esc** 随时退出 |

源码仓库：[Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive)。
