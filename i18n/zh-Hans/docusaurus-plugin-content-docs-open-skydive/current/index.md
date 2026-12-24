---
title: "Open Skydive"
slug: /
description: "边说边操作真实桌面，关键一步始终由你把关。本机语音识别、蓝色虚拟指针瞄准、按证据放行低风险操作，随时人工接管。"
mdx:
  format: mdx
---

# Open Skydive 文档

用语音或文字下达任务，蓝色指针会预览点击位置。按 **Esc** 可以中断操作。实时任务暂停后，你可以先追问刚才做了什么，再修改目标或核对最新画面上的下一步动作。第一次使用可以先体验离线画布，再选择要共享的桌面区域。

![Open Skydive 从左边的报价表中选出供应商，切换到右边的窗口填写采购单，等用户确认后保存草稿。](/img/open-skydive/quote-to-draft-zh.gif)

*Open Skydive 从左边的报价表中选出供应商，切换到右边的窗口填写采购单，由你确认后保存草稿 — [查看动图](pathname:///img/open-skydive/quote-to-draft-zh.gif) · [观看 64 秒中文字幕实录（MP4）](https://github.com/Valen-Team/open-skydive/raw/main/docs/media/quote-to-draft-zh.mp4)。*

<Cards>
<Card title="在线体验 Demo" href="pathname:///open-skydive/demo/" icon="zap">直接在浏览器打开交互画布，免下载、免账号、免 API Key 体验「夜航现场」海报和选座练习。</Card>
<Card title="快速上手与语音实录" href="/open-skydive/start/quickstart/" icon="rocket">从离线画布和免密钥桌面试用开始，学习暂停追问和在 Windows 上核对输入进度。</Card>
<Card title="模型、单双脑与隐私" href="/open-skydive/start/models-and-privacy/" icon="bot">连接本机或云端模型，了解三档审批策略，以及 Gemini Live、OpenAI Realtime 和 Qwen Live 会收到哪些数据。</Card>
<Card title="接入 Coding Agent（MCP）" href="/open-skydive/start/mcp/" icon="wrench">通过零依赖 stdio MCP 配合按需开启的本机桥接自动发现、`--status` / `--print-config`，让 Claude Code、Codex、Cursor 或 OpenCode 看屏、定位并受控操作桌面。</Card>
<Card title="安装包与系统权限（v0.6.5）" href="/open-skydive/start/packaging/" icon="list-checks">下载校验内置 134 MB 中英离线语音包（另支持可选 838 MB Qwen3-ASR 0.6B 与 198 MB Whisper 包）的 v0.6.5 三平台安装包，支持一行终端脚本、Homebrew、应用内更新或从源码打包。</Card>
<Card title="性能与全双工基准" href="/open-skydive/reference/performance/" icon="trophy">30 项公开基准套件、全双工流式语音、单双脑决策基准、打包版 Chrome 实测、X11 点击延迟与本地 OCR 复用耗时。</Card>
<Card title="测试与实录复现" href="/open-skydive/reference/testing/" icon="database">自动化测试套件、语音回放与独立 Chromium 浏览器及桌面工作流录像复现命令。</Card>
<Card title="分析证据与实现边界" href="/open-skydive/reference/observations/" icon="book-open">公开行为目标、REA 静态检查记录与 Open Skydive 的独立重实现边界。</Card>
</Cards>

## 版本动态

- **[v0.6.5](/release/open-skydive-0.6.5/)** · 2026-12-24 — 新增全局按住说话“指向并说话”离线点击/拖放、可选 `838 MB` Qwen3-ASR 0.6B 高精度离线语音包、设置面板直连 Qwen Live、安装包内置 `--skydive-mcp` 与 `/mcp` 注册，原生 Anthropic 默认切换至 `claude-sonnet-4-6`。
- **[v0.6.4](/release/open-skydive-0.6.4/)** · 2026-12-23 — 实时任务暂停后可以先追问，继续前再看最新画面并确认下一步。新增 Qwen Live、Windows 输入中断核对和波兰语听写。两种 Mac 安装包均已签名并通过 Apple 公证。
- **[v0.6.3](/release/open-skydive-0.6.3/)** · 2026-12-20 — 发行版安装包直接内置 134 MB 中英离线语音包；全新 macOS 首次引导、原生权限弹窗与按项重新授权；新增免 Key 真实桌面滚动预演、不抢焦点的全局按住说话、跨平台本地控件读取与模型共享隔离（macOS AX / Windows UIA / Linux AT-SPI）、1–48 离线控件编号、西班牙语界面、可选 198 MB Whisper Base + Silero VAD 多语言语音包、可选 **OpenAI Realtime**、逐步教学、参数化保存工作流、实验性后台检索、四意图模型连接与官方 Codex 登录引导、NVIDIA NIM 预设、Gemini 4 / `gemini-helium` 默认配置（启用 `LOW`/`MINIMAL` 推理档）、OpenAI 默认 `low` 推理档及 30 项公开基准套件。
- **[v0.6.2](/release/open-skydive-0.6.2/)** · 2026-12-19 — 支持选择副屏或框选工作区并用蓝色虚拟指针预览目标，新增**每次询问**、**智能审批**与仅本次生效的 **Turbo** 三档审批，支持本机 Ollama / LM Studio 自动发现、**Gemini Vision**、**Codex CLI** 与可选 **Gemini Live**，并提供语音预热、离线播报、托盘常驻与按住说话、Wayland 门户标注及本机 MCP 自动发现。
- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — 欢迎页支持离线一键体验、下载语音包与本机麦克风检测（已配置用户直接进入悬浮控制栏），新增一行终端命令安装、Homebrew Cask 与应用内更新，支持 macOS 单脑辅助功能控件信息可选共享、单双脑连续输入合并确认，以及 `skydive_verify` MCP 验收工具。
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — 首页直接配置 DeepSeek、OpenAI 或自定义服务（支持 Responses 与 Chat Completions），支持本地快捷直达网址与单脑连续键盘输入合并确认，并加固高分屏截图、MCP 与残缺语音包重装。
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — 用中文下指令时支持停顿后继续说或中途改口，改进 Windows 高分屏截图与输入焦点处理，新增语音包下载镜像选项与 80 秒双语产品演示。
- **[v0.4.1 预览版](/release/open-skydive-0.4.1/)** · 2026-12-16 — 启动页可选 **单脑** 或 **双脑** 模式，也可免密钥直接进入离线练习画布；新增本机全双工流式语音与多服务商接入。
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — 新增「夜航现场（Moon Beat）」互动场景、应用内语音包下载引导与模型连接测试。

## 下载 v0.6.5

安装 **Open Skydive 0.6.5**（已内置 134 MB 中英离线语音包）后点 **一键体验**、**无需账号，试用真实桌面** 或 **进入练习画布**，离线练习与桌面试用无需 API 密钥或账号。

| 平台 | 下载 v0.6.5 | 验证状态与说明 |
| --- | --- | --- |
| macOS · Apple 芯片 | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-mac-arm64.pkg) | Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证。参阅[首次打开与授权](/open-skydive/start/packaging/#macos-first-launch)。 |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-windows-x64.exe) | 未签名。打开前请[核对校验和](#code-signing-policy)。安装到当前用户目录，目标窗口需为普通权限。 |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive_0.6.5_amd64.deb) · [便携版](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive-linux-x64.tar.gz) | 未签名。**X11**（`libX11`、`libXtst`）为完整桌面控制已验证路径；**Wayland** 默认通过 XDG Desktop Portal 共享画面用于标注（验证全局急停快捷键后可开启指针控制）。 |
| 浏览器体验 | [在线打开](pathname:///open-skydive/demo/) · [单文件 HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive.html) | 直接在浏览器体验「夜航现场」与练习画布，无需桌面权限。 |

[0.6.5 全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5) · [SHA-256 校验和](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt) · [代码签名策略（Code signing policy）](/open-skydive/start/packaging/#code-signing-policy) · [隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy) · [技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub 仓库](https://github.com/Valen-Team/open-skydive)

终端一行命令安装（默认获取最新发行版并在安装前校验 SHA-256）：

```sh
# macOS（Apple 芯片）或 Linux（x64）
curl -fsSL https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.sh | sh

# macOS Homebrew 安装
brew tap valen-team/skydive https://github.com/Valen-Team/open-skydive
brew install --cask valen-team/skydive/open-skydive
```

```powershell
# Windows（64 位 PowerShell）
irm https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.ps1 | iex
```

### 代码签名策略（Code signing policy） {#code-signing-policy}

**Windows x64 的 EXE 尚未签名**，SignPath 证书仍在等待签发。系统可能提示风险或阻止安装。打开前请核对 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt)。校验和只能验证文件完整性，无法验证发布者身份。

Windows 免费代码签名由 [SignPath.io](https://about.signpath.io/) 提供，证书由 [SignPath Foundation](https://signpath.org/) 签发（Free code signing provided by SignPath.io, certificate by SignPath Foundation）。发行安装包均由公开的 [GitHub Actions 流水线](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) 从源码自动构建。

- **提交与代码审查（Committers and reviewers）：** [Valen Team 维护成员](https://github.com/orgs/Valen-Team/people)（[`Liuziyu77`](https://github.com/Liuziyu77)、[`SYuan03`](https://github.com/SYuan03)、[`yuhangzang`](https://github.com/yuhangzang)）
- **发版签名审批（Approvers）：** [`yuhangzang`](https://github.com/yuhangzang)
- **隐私策略（Privacy policy）：** Open Skydive 不含任何遥测采集，除非由用户明确触发或配置，不会向任何外部网络系统传输信息。各模式的数据流向与第三方模型服务说明见[隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy)。

## 核心特性与实测指标

| 维度 | 能力 / 实测表现 |
| --- | --- |
| 内置离线语音与多语言 | 发行版安装包默认内置 `134 MB` Apache-2.0 中英流式 Zipformer 语音包；另支持按需下载可选 `838 MB` Apache-2.0 Qwen3-ASR 0.6B + Silero VAD（`auto/zh/en/hi/pl` 与拼音热词）与 `198 MB` MIT Whisper Base + Silero VAD（`bn/hi/pl/auto`）离线语音包；界面与本地指令支持中、英、西三语 |
| 全双工边说边操作 | 12/12 次打包版 Chrome 实测均在语音结束前完成首击（相对语音结束 `−1,655` 至 `−737 ms`）；支持中途停顿与改口、不抢焦点的全局按住说话，以及可选 **Gemini Live** / **OpenAI Realtime** / **Qwen Live** 云端实时语音 |
| 单脑与双脑模式 | **单脑**由一个视觉模型直接规划；**双脑**默认叠加 **Valen-Decision 4B** 独立复核意图、无标记截图定位、风险与操作结果（12/12 次 Chrome 双脑检查通过） |
| 离线控件、指向操作与工作流 | 免 Key 真实桌面滚动预演；**指向并说话**（按住全局快捷键指向具名控件离线点击/拖放）；`1`–`48` 离线控件编号与九宫格定位；示范录制与参数化保存工作流（`{{参数名}}`）；`/budget`、`/undo`、`/watch`、`/window`、`/handoff`、`/dictate`、`/ask`、`/rewrite`、`/app`、`/prefs`；30 项公开基准套件 30/30 通过 |
| Coding Agent MCP | v0.6.5+ 安装包内置 `--skydive-mcp` 启动器与 `/mcp` 客户端注册（Codex / Cursor），源码版 `desktop/mcp.mjs` 支持 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode**，提供 `--status`、`--print-config`、`frame_delta`、免 Key Valen-Decision `bbox` 定位与回环审批桥 |
| 低延迟点击与 OCR 复用 | 隔离 Linux X11 下审批到点击中位数 **59.1 → 25.9 ms**（12/12 命中）；画面不变时 OCR 缓存复用 **278.7 → 0.09 ms**（不含截图） |
| 蓝色指针、三档审批与接管 | 蓝色叠加指针预览落点并在点击时短暂借还系统光标；支持**每次询问**、**智能审批**与仅本次生效的 **Turbo**（三档均受硬安全底线保护）；按一次 **Esc** 中断任务，1 秒内连按两次 **Esc** 退出桌面控制，也可开启**移动鼠标即接管** |

## 社区与链接

欢迎加入 [Valen Team Discord](https://discord.gg/TcVX8ks7bw)、体验 [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive?lang=zh)，或阅读 [Open Skydive 技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf)。

Open Skydive 由 [Valen Team](https://github.com/Valen-Team) 基于 Apache 2.0 协议独立开源。源码仓库：[Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive)。
