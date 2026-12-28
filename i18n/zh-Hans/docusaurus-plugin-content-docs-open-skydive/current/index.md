---
title: "Open Skydive"
slug: /
description: "开源 AI 桌面助手，支持 macOS、Windows 与 Linux。悬浮胶囊与 Skywing 桌面伙伴、应用级隐私遮挡、本机文档处理、内置离线语音、蓝色虚拟指针与 Esc 瞬时接管。"
mdx:
  format: mdx
---

# Open Skydive 文档

用语音或文字指挥 macOS、Windows 与 Linux 桌面完成跨应用任务。蓝色虚拟指针会先预览点击落点，关键一步在悬浮胶囊中由你把关；按 **Esc** 可随时暂停、追问刚才做了什么、中途改口或人工接管。可以先免安装体验浏览器练习画布，或直接下载内置中英文离线语音的 **v0.6.7** 桌面版。

![Open Skydive 从左边的报价表中选出供应商，切换到右边的窗口填写采购单，等用户确认后保存草稿。](/img/open-skydive/quote-to-draft-zh.gif)

*Open Skydive 从左边的报价表中选出供应商，切换到右边的窗口填写采购单，由你确认后保存草稿 — [查看动图](pathname:///img/open-skydive/quote-to-draft-zh.gif) · [观看 64 秒中文字幕实录（MP4）](https://github.com/Valen-Team/open-skydive/raw/main/docs/media/quote-to-draft-zh.mp4)。*

## 悬浮胶囊与 Skywing 桌面伙伴

可将控制栏收窄为不挡窗口的悬浮胶囊，实时展示听写转写、执行步骤、内联审批卡、步骤历史抽屉与一键**停止**按钮；搭配可选的原创 **Skywing** 桌面伙伴，支持浅色/深色主题、指针自动避让与点击穿透。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '12px'}}>
  <img src="/img/open-skydive/v066-capsule-skywing-light-zh.png" alt="浅色模式悬浮胶囊与 Skywing 桌面伙伴" />
  <img src="/img/open-skydive/v066-capsule-skywing-dark-zh.png" alt="深色模式悬浮胶囊与 Skywing 桌面伙伴" />
</div>

![悬浮胶囊四种实拍状态：听写中、执行中、待确认、已完成](/img/open-skydive/v066-capsule-states-zh.png)

![Skywing 桌面伙伴七种实时状态：待机、聆听中、思考中、操作中、等待确认、已完成、休眠](/img/open-skydive/v066-skywing-states-zh.png)

<Cards>
<Card title="在线体验 Demo" href="pathname:///open-skydive/demo/" icon="zap">直接在浏览器打开交互画布，免下载、免账号、免 API Key 体验「夜航现场」海报和选座练习。</Card>
<Card title="快速上手与语音实录" href="/open-skydive/start/quickstart/" icon="rocket">从离线画布、免密钥桌面试用、悬浮胶囊、只教我模式、本机文档处理开始，复现桌面语音操作。</Card>
<Card title="模型、单双脑与隐私" href="/open-skydive/start/models-and-privacy/" icon="bot">连接本机或云端模型，配置应用级允许/仅观察/排除隐私规则与窗口遮挡，了解三档审批与数据流向。</Card>
<Card title="接入 Coding Agent（MCP）" href="/open-skydive/start/mcp/" icon="wrench">通过零依赖 stdio MCP 配合私有 Unix 套接字 / 命名管道自动发现，让 Claude Code、Codex、Cursor 或 OpenCode 受控看屏与操作桌面。</Card>
<Card title="安装包与系统权限（v0.6.7）" href="/open-skydive/start/packaging/" icon="list-checks">下载校验内置 134 MB 中英离线语音包（另支持可选 838 MB Qwen3-ASR 0.6B 与 198 MB Whisper 包）的 v0.6.7 三平台安装包，支持一行命令、Homebrew、空闲自动更新与 Ubuntu DEB 升级。</Card>
<Card title="性能与全双工基准" href="/open-skydive/reference/performance/" icon="trophy">30 项公开基准套件、全双工流式语音、单双脑决策基准、打包版 Chrome 实测、X11 点击延迟与本地 OCR 复用耗时。</Card>
<Card title="测试与实录复现" href="/open-skydive/reference/testing/" icon="database">自动化测试套件、语音回放与独立 Chromium 浏览器及桌面工作流录像复现命令。</Card>
<Card title="分析证据与实现边界" href="/open-skydive/reference/observations/" icon="book-open">公开行为目标、REA 静态检查记录与 Open Skydive 的独立重实现边界。</Card>
</Cards>

## 版本动态

- **[v0.6.7](/release/open-skydive-0.6.7/)** · 2026-12-28 — 稳定性与可靠性专项更新：区分「已发出操作」与「已验证结果」，无进展循环自动暂停，Windows 输入前重新核对目标窗口；新增按需本地保存暂停任务与重启恢复、任务摘要复用、工作流导入预览与示例值本地演练；可选 Whisper 语音包新增葡萄牙语；修复语音停止清理与文档/日历边界问题。
- **[v0.6.6](/release/open-skydive-0.6.6/)** · 2026-12-27 — 全新悬浮胶囊、步骤进度抽屉与 **Skywing** 桌面伙伴；应用级隐私规则（**允许 / 仅观察 / 排除**）与敏感窗口遮挡；设置中一键安装可选本机文档工具（Excel/CSV/Word/PPT/PDF）与日历 `.ics` / EventKit 草稿；新增巴西葡萄牙语界面；MCP 本机自动发现默认切为私有 Unix 套接字 / 命名管道；语音包支持断点续传；空闲统一更新提示与 Ubuntu DEB 授权升级。
- **[v0.6.5](/release/open-skydive-0.6.5/)** · 2026-12-24 — 新增全局按住说话“指向并说话”离线点击/拖放、可选 `838 MB` Qwen3-ASR 0.6B 高精度离线语音包、设置面板直连 Qwen Live、安装包内置 `--skydive-mcp` 与 `/mcp` 注册，原生 Anthropic 默认切换至 `claude-sonnet-4-6`。
- **[v0.6.4](/release/open-skydive-0.6.4/)** · 2026-12-23 — 实时任务暂停后可以先追问，继续前再看最新画面并确认下一步。新增 Qwen Live、Windows 输入中断核对和波兰语听写。两种 Mac 安装包均已签名并通过 Apple 公证。
- **[v0.6.3](/release/open-skydive-0.6.3/)** · 2026-12-20 — 发行版安装包直接内置 134 MB 中英离线语音包；全新 macOS 首次引导与原生权限弹窗；新增免 Key 真实桌面滚动预演、不抢焦点的全局按住说话、本地控件读取与模型共享隔离、1–48 离线控件编号、西班牙语界面、可选 198 MB Whisper Base 多语言语音包、可选 **OpenAI Realtime**、逐步教学、参数化保存工作流、四意图模型连接与官方 Codex 登录引导及 30 项公开基准套件。
- **[v0.6.2](/release/open-skydive-0.6.2/)** · 2026-12-19 — 支持选择副屏或框选工作区并用蓝色虚拟指针预览目标，新增**每次询问**、**智能审批**与仅本次生效的 **Turbo** 三档审批，支持本机 Ollama / LM Studio 自动发现、**Gemini Vision**、**Codex CLI** 与可选 **Gemini Live**，并提供 Wayland 门户标注与本机 MCP 自动发现。
- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — 欢迎页离线一键体验、一行终端命令安装、Homebrew Cask、应用内更新与 `skydive_verify`。
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — 首页直接配置 DeepSeek、OpenAI 或自定义端点、本地快捷直达网址与连续键盘输入合并确认。
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — 中文语音中途停顿改口、Windows 高分屏截图加固与语音包下载镜像选项。
- **[v0.4.1 预览版](/release/open-skydive-0.4.1/)** · 2026-12-16 — 启动页可选单脑/双脑模式、免密钥离线练习画布与本机全双工流式语音。
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — 新增「夜航现场（Moon Beat）」互动场景、应用内语音包下载引导与模型连接测试。

## 下载 v0.6.7

安装 **Open Skydive 0.6.7**（已内置 134 MB 中英离线语音包）后点 **一键体验**、**无需账号，试用真实桌面** 或 **进入练习画布**，离线练习与桌面试用无需 API 密钥或账号。

| 平台 | 下载 v0.6.7 | 验证状态与说明 |
| --- | --- | --- |
| macOS · Apple 芯片 | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.pkg) | 已签名并通过 Apple 公证。参阅[首次打开与授权](/open-skydive/start/packaging/#macos-first-launch)。 |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-windows-x64.exe) | SignPath 证书审核中，暂未签名。打开前请先[核对校验和](#code-signing-policy)，SmartScreen 提示时点**「更多信息 → 仍要运行」**。安装到当前用户目录，目标窗口需为普通权限。 |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive_0.6.7_amd64.deb) · [便携版](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive-linux-x64.tar.gz) | **X11**（`libX11`、`libXtst`）为完整桌面控制已验证路径；**Wayland** 默认通过 XDG Desktop Portal 共享画面用于标注（验证全局急停快捷键后可开启指针控制）。 |
| 浏览器体验 | [在线打开](pathname:///open-skydive/demo/) · [单文件 HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive.html) | 直接在浏览器体验「夜航现场」与练习画布，无需桌面权限。 |

[0.6.7 全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7) · [SHA-256 校验和](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) · [代码签名策略（Code signing policy）](/open-skydive/start/packaging/#code-signing-policy) · [隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy) · [技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub 仓库](https://github.com/Valen-Team/open-skydive)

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

**Windows x64 的 EXE 尚未签名**（SignPath 证书审核中），打开前请核对 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt)。

Windows 免费代码签名由 [SignPath.io](https://about.signpath.io/) 提供，证书由 [SignPath Foundation](https://signpath.org/) 签发（Free code signing provided by SignPath.io, certificate by SignPath Foundation）。发行安装包均由公开的 [GitHub Actions 流水线](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) 从源码自动构建。

- **提交与代码审查（Committers and reviewers）：** [Valen Team 维护成员](https://github.com/orgs/Valen-Team/people)（[`Liuziyu77`](https://github.com/Liuziyu77)、[`SYuan03`](https://github.com/SYuan03)、[`yuhangzang`](https://github.com/yuhangzang)）
- **发版签名审批（Approvers）：** [`yuhangzang`](https://github.com/yuhangzang)
- **隐私策略（Privacy policy）：** Open Skydive 不含任何遥测采集，除非由用户明确触发或配置，不会向任何外部网络系统传输信息。各模式的数据流向与第三方模型服务说明见[隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy)。

## 核心特性与实测指标

| 维度 | 能力 / 实测表现 |
| --- | --- |
| 悬浮胶囊、引导与 Skywing | 轻巧悬浮胶囊展示实时状态、回复气泡、内联审批与步骤抽屉，支持**单步引导 / 只教我**；可选原创 **Skywing** 桌面伙伴（浅/深色主题、指针避让、点击穿透）；顶部支持中、英、西、巴西葡萄牙四语切换 |
| 应用级隐私与本机文档处理 | 可为应用单独设置**允许 / 仅观察 / 排除**（遮挡敏感窗口像素并拦截 AX/OCR/选中文本/Live/MCP）；设置中按需安装独立 Python 环境即可本机处理 Excel/CSV/Word/PPT/PDF 并预览另存副本；日历与提醒草稿支持导出 `.ics` 或写入 macOS EventKit |
| 内置离线语音与多语言 | 发行版安装包默认内置 `134 MB` Apache-2.0 中英流式 Zipformer 语音包；可选 `838 MB` Apache-2.0 Qwen3-ASR 0.6B + Silero VAD 与 `198 MB` MIT Whisper Base + Silero VAD 语音包均支持断点续传与离线导入 |
| 全双工边说边操作 | 12/12 次打包版 Chrome 实测均在语音结束前完成首击（相对语音结束 `−1,655` 至 `−737 ms`）；支持中途停顿、追问与改口、不抢焦点的全局按住说话，以及可选 **Gemini Live** / **OpenAI Realtime** / **Qwen Live** 云端实时语音 |
| 单脑与双脑模式 | **单脑**由一个视觉模型直接规划；**双脑**默认叠加 **Valen-Decision 4B** 独立复核意图、无标记截图定位、风险与操作结果（12/12 次 Chrome 双脑检查通过） |
| 离线控件、指向操作与工作流 | 免 Key 真实桌面滚动预演；**指向并说话**；`1`–`48` 离线控件编号与九宫格定位；参数化保存工作流（`{{参数名}}`）与快捷动作；`/budget`、`/undo`、`/watch`、`/window`、`/handoff`、`/dictate`、`/ask`、`/rewrite`、`/app`、`/prefs`；30 项公开基准套件 30/30 通过 |
| 私有 IPC Coding Agent MCP | v0.6.5+ 安装包内置 `--skydive-mcp` 启动器与 `/mcp` 注册（Codex / Cursor），源码版 `desktop/mcp.mjs` 支持 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode**；本机自动发现默认走用户私有 Unix 套接字或命名管道，零 TCP 监听端口 |
| 低延迟点击、OCR 复用与接管 | 隔离 Linux X11 下审批到点击中位数 **59.1 → 25.9 ms**（12/12 命中）；画面不变时 OCR 缓存复用 **278.7 → 0.09 ms**（不含截图）；蓝色虚拟指针配合**每次询问 / 智能审批 / Turbo** 三档审批，按 **Esc** 中断、连按两次退出 |

## 社区与链接

欢迎加入 [Valen Team Discord](https://discord.gg/TcVX8ks7bw)、体验 [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive?lang=zh)，或阅读 [Open Skydive 技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf)。

Open Skydive 由 [Valen Team](https://github.com/Valen-Team) 基于 Apache 2.0 协议独立开源。源码仓库：[Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive)。
