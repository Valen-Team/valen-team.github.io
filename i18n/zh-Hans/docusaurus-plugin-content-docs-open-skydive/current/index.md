---
title: "Open Skydive"
slug: /
description: "边说边操作，随时接管桌面。用中文或英文控制桌面，也可以打字；语音在本机识别，支持单脑与双脑视觉模式，点击前由你确认，移动鼠标立即接管。"
mdx:
  format: mdx
---

# Open Skydive 文档

Open Skydive 是一款支持随时中断的开源桌面 Agent，内置本机流式语音识别、单脑 / 双脑视觉规划与核验、本地 OCR 和屏幕可视标注。你可以用中文或英文说话，也可以直接打字：常用快捷操作在本地直接执行，触及桌面的点击会先高亮标出并等待确认，执行中移动鼠标或按 **Esc** 可随时接管。

![连续切换 Chrome 设置，打开电音模式，把两人连座改成三人连座，最后移动鼠标接管桌面](/img/open-skydive/open-skydive-demo-zh.gif)

*连续切换 Chrome 设置，打开电音模式，把两人连座改成三人连座，最后移动鼠标接管桌面 — [查看 32 秒动图](pathname:///img/open-skydive/open-skydive-demo-zh.gif) · [下载 80 秒有声演示（MP4，约 12 MB）](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.0/open-skydive-demo-zh.mp4)。桌面实录剪辑，使用合成语音和脚本确认，海报编辑由脚本提交本地指令。*

<Cards>
<Card title="在线体验 Demo" href="pathname:///open-skydive/demo/" icon="zap">直接在浏览器打开交互画布，免下载、免账号、免 API Key 体验「夜航现场」海报和选座练习。</Card>
<Card title="快速上手与语音实录" href="/open-skydive/start/quickstart/" icon="rocket">一分钟离线体验、无密钥本地控制浏览器，以及 Impress、JupyterLab 与 Calc 语音操作实录。</Card>
<Card title="模型、单双脑与隐私" href="/open-skydive/start/models-and-privacy/" icon="bot">配置 OpenAI、DeepSeek 视觉、Claude、OpenRouter、Ollama 或 LM Studio，了解单脑/双脑与源码运行。</Card>
<Card title="接入 Coding Agent（MCP）" href="/open-skydive/start/mcp/" icon="wrench">通过零依赖 stdio MCP 让 Claude Code、Codex、Cursor 或 OpenCode 看屏、调用 Valen-Decision 定位、核验结果并受控操作桌面。</Card>
<Card title="安装包与系统权限（v0.6.1）" href="/open-skydive/start/packaging/" icon="list-checks">下载校验 v0.6.1 三平台安装包（或通过一行终端脚本与 Homebrew 安装）、应用内检查更新、配置语音包镜像或从源码打包。</Card>
<Card title="性能与全双工基准" href="/open-skydive/reference/performance/" icon="trophy">全双工流式语音、单双脑决策基准、打包版 Chrome 实测、X11 点击延迟与本地 OCR 复用耗时。</Card>
<Card title="测试与实录复现" href="/open-skydive/reference/testing/" icon="database">自动化测试套件、语音回放与独立 Chromium 浏览器及桌面工作流录像复现命令。</Card>
<Card title="分析证据与实现边界" href="/open-skydive/reference/observations/" icon="book-open">公开行为目标、REA 静态检查记录与 Open Skydive 的独立重实现边界。</Card>
</Cards>

## 版本动态

- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — 欢迎页支持离线一键体验、下载语音包与本机麦克风检测（已配置用户直接进入悬浮控制栏），新增一行终端命令安装、Homebrew Cask 与应用内更新，支持 macOS 单脑辅助功能控件信息可选共享、单双脑连续输入合并确认，以及 `skydive_verify` MCP 验收工具。
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — 首页直接配置 DeepSeek、OpenAI 或自定义服务（支持 Responses 与 Chat Completions），支持本地快捷直达网址与单脑连续键盘输入合并确认，并加固高分屏截图、MCP 与残缺语音包重装。
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — 用中文下指令时支持停顿后继续说或中途改口，改进 Windows 高分屏截图与输入焦点处理，新增语音包下载镜像选项与 80 秒双语产品演示。
- **[v0.4.1 预览版](/release/open-skydive-0.4.1/)** · 2026-12-16 — 启动页可选 **单脑** 或 **双脑** 模式，也可免密钥直接进入离线练习画布；新增本机全双工流式语音与多服务商接入。
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — 新增「夜航现场（Moon Beat）」互动场景、应用内语音包下载引导与模型连接测试。

## 下载 v0.6.1

安装 **Open Skydive 0.6.1** 后点 **一键体验**（看画布换配色、改标题、圈出收藏）或 **进入练习画布**，离线练习无需 API 密钥或桌面权限。

| 平台 | 下载 v0.6.1 | 首次打开说明 |
| --- | --- | --- |
| macOS · Apple 芯片 | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-mac-arm64.pkg) | 把 **Open Skydive** 拖入「应用程序」。仅含临时签名；如遇 Gatekeeper 拦截，见 [macOS 首次打开步骤](/open-skydive/start/packaging/#macos-first-launch)。 |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-windows-x64.exe) | 安装到当前用户目录，从「开始 → Open Skydive」启动。未签名，可能触发 SmartScreen 提示。 |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive_0.6.1_amd64.deb) · [便携版](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive-linux-x64.tar.gz) | 未签名。控制桌面需要 X11；Wayland 下可使用练习画布。 |
| 浏览器体验 | [在线打开](pathname:///open-skydive/demo/) · [单文件 HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive.html) | 直接在浏览器体验「夜航现场」与练习画布，无需桌面权限。 |

[0.6.1 全部下载](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1) · [SHA-256 校验和](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/SHA256SUMS.txt) · [代码签名策略（Code signing policy）](/open-skydive/start/packaging/#code-signing-policy) · [隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy) · [技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub 仓库](https://github.com/Valen-Team/open-skydive)

终端一行命令安装（自动校验 Release 的 SHA-256 摘要后落盘）：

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

Windows 免费代码签名由 [SignPath.io](https://about.signpath.io/) 提供，证书由 [SignPath Foundation](https://signpath.org/) 签发（Free code signing provided by SignPath.io, certificate by SignPath Foundation）。发行安装包均由公开的 [GitHub Actions 流水线](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) 从源码自动构建。

- **提交与代码审查（Committers and reviewers）：** [Valen Team 维护成员](https://github.com/orgs/Valen-Team/people)（[`Liuziyu77`](https://github.com/Liuziyu77)、[`SYuan03`](https://github.com/SYuan03)、[`yuhangzang`](https://github.com/yuhangzang)）
- **发版签名审批（Approvers）：** [`yuhangzang`](https://github.com/yuhangzang)
- **隐私策略（Privacy policy）：** Open Skydive 不含任何遥测采集，除非由用户明确触发或配置，不会向任何外部网络系统传输信息。各模式的数据流向与第三方模型服务说明见[隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy)。

## 核心特性与实测指标

| 维度 | 能力 / 实测表现 |
| --- | --- |
| 全双工边说边操作 | 12/12 次打包版 Chrome 实测均在语音结束前完成首击（相对语音结束 `−1,655` 至 `−737 ms`）；中英文均支持中途停顿与改口 |
| 单脑与双脑模式 | **单脑**由一个视觉模型直接规划；**双脑**默认叠加 **Valen-Decision 4B** 独立复核意图、无标记截图定位、风险与操作结果（12/12 次 Chrome 双脑检查通过） |
| Coding Agent MCP | 零依赖 stdio 服务（`desktop/mcp.mjs`），支持 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode**，内置免 Key 的 Valen-Decision `bbox` 定位与回环审批桥 |
| 低延迟点击与 OCR 复用 | 隔离 Linux X11 下审批到点击中位数 **59.1 → 25.9 ms**（12/12 命中）；画面不变时 OCR 缓存复用 **278.7 → 0.09 ms**（不含截图） |
| 审批与瞬时接管 | 点击、输入与快捷键默认需核对确认；移动鼠标立即暂停，按一次 **Esc** 中断任务，1 秒内连按两次 **Esc** 退出桌面控制 |

## 社区与链接

欢迎加入 [Valen Team Discord](https://discord.gg/TcVX8ks7bw)、体验 [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive?lang=zh)，或阅读 [Open Skydive 技术报告（PDF）](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf)。

Open Skydive 由 [Valen Team](https://github.com/Valen-Team) 基于 Apache 2.0 协议独立开源。源码仓库：[Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive)。
