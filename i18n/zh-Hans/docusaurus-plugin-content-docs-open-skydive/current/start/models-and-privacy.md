---
title: "模型、单双脑与隐私"
description: "配置 DeepSeek 视觉、OpenAI、Anthropic Claude、OpenRouter、Ollama、LM Studio 或兼容服务，选择单脑或双脑执行模式，了解数据流向并从源码运行。"
---

# 模型、单双脑与隐私

## 配置视觉模型

在欢迎页点 **连接真实桌面**（若在练习画布中，先点 **返回首页**）。切换服务商会清空刚填的密钥；打开 **更多设置 → 模型连接** 可查看全部服务商：

- **OpenAI（首次连接默认）：** 默认使用 `gpt-6.1-terra`。点 **创建 OpenAI API 密钥**，粘贴来自 [OpenAI API 密钥页面](https://platform.openai.com/api-keys) 的密钥并确认该项目能访问所选模型，再点 **测试连接**。如需改选 `gpt-6-luna`、`gpt-6.2-sol` 或 **手动输入模型 ID**（需支持 Responses API 的图片输入与 JSON 输出），打开 **更多设置 → 模型连接**。
- **DeepSeek：** 自动选择 DeepSeek V4.1 Flash（`deepseek-flash`）。从 [DeepSeek API 密钥页面](https://platform.deepseek.com/api_keys) 复制密钥粘贴并点击 **测试连接**。
- **自定义服务：** 填写 **服务地址**（例如 `https://api.example.com/v1`）、准确 **主模型 ID**、**API 密钥** 并按服务商文档选择 **API 协议**：**Responses** 走 `/v1/responses`，**Chat Completions** 走 `/v1/chat/completions`。选择 **Responses** 时，`deepseek-v4.1-flash`（及带四位数字后缀如 `deepseek-v4.1-flash-1214`）沿用本地 OCR 文本路径；若该模型部署支持图片输入，可改选 **Chat Completions** 启用视觉。
- **Anthropic Claude、OpenRouter、Ollama 与 LM Studio：** 均在 **模型连接** 中提供独立选项。使用 Ollama 或 LM Studio 时，先在本机启动服务、填入已安装的视觉模型 ID 并沿用预填本机地址；若本机服务无需鉴权，密钥可留空。

已配置视觉模型的用户下次启动会直接显示**悬浮控制栏**。需要时点 **解锁已保存的连接**，核对接收方后可先输入指令再点授权按钮；启动和解锁都不会自动截屏或录音。点 **返回首页** 可回到欢迎页。

**HTTP 与内网端点说明：** 公网远程域名必须使用 HTTPS。本机回环（`localhost` / `127.0.0.1`）与私网 IP 字面量（`10.x.x.x`、`172.16–31.x.x`、`192.168.x.x`）允许使用 HTTP（便于局域网代理、Ollama 和 LM Studio），但请注意 HTTP 会明文传输密钥和请求内容；域名形式的 HTTP 仍仅限 `localhost`。

### 测试连接、选择共享范围与密钥存储

1. 点击 **测试连接**。OpenAI、DeepSeek 官方连接及自定义 **Chat Completions** 连接会发送内置测试图和固定短文本验证视觉通路（不会截取你的桌面，可能产生 API 费用）；其他连接通过短文本验证。
2. 共享整个主屏时，核对服务商与权限后点击 **允许截图并开启桌面控制**；只想共享部分画面时，打开 **更多设置**，在 **模型连接** 中配置并点 **应用连接**，然后 **框选工作区**，核对范围后点 **允许截图并控制**。
3. 密钥默认仅在本次运行有效；系统支持加密存储时可勾选记住密钥（macOS 下次启动时按需解锁）。应用新连接会替换已保存的记录。

![欢迎页可一键体验、设置语音或连接真实桌面](/img/open-skydive/launch-zh.png)

## 选择单脑或双脑模式

在连接页展开 **执行选项**（也可在此直接开启 **只标注，不操作**），或在设置的 **执行模式** 中切换：

- **单脑（Single）：** 由一个视觉模型直接规划下一步，配置最简单、请求次数最少，建议初次使用时优先尝试。
- **双脑（Dual）：** 在视觉规划模型之外，默认将工作区截图和语音转写发送给独立决策模型 **Valen 4B**（`valen-4b`），并行判断语音意图、在无标记原图上独立定位点击目标、评估操作风险并核验可见结果。两边定位不一致时会直接取消点击，且桌面点击依然需要人工确认。切换主规划模型时保留独立决策服务配置。
- **合并确认连续键盘输入（默认关闭，按需开启）：** 在 **语音与操作选项** 中可为 **单脑** 与 **双脑** 的桌面文字任务开启。选择 **允许连续输入** 或 **确认点击并允许输入** 后，当前指令可在所显示的前台应用中连续输入文字、全选或使用 Tab、方向键等导航键；每次点击、按 Enter 或执行提示复核的动作都会单独提示，切换应用、发出新指令或手动接管会重置授权。

启动前通过环境变量 `SKYDIVE_DUAL_DECIDER`（源码版也可写入 `.env`）并重启可切换决策服务商：

| `SKYDIVE_DUAL_DECIDER` | 接收方与模型 |
| --- | --- |
| `valen`（默认） | 托管 Valen 服务（`https://api.valen-team.workers.dev`）或自定义 `VALEN_API_URL`，默认使用 `VALEN_MODEL=valen-4b`，支持可选 `VALEN_API_KEY`。 |
| `decisions` | 任意兼容 `/v1/decisions`（`choice` 与 `bbox`）的独立服务，配置 `DECISION_BASE_URL`、`DECISION_MODEL` 及可选 `DECISION_API_KEY`。 |
| `jev` | 直连 TypeSafe 官方 `/v1/systemone`，需配置自己的 `TYPESAFE_API_KEY`（或 `JEV_API_KEY`）和 `JEV_MODEL`（默认 `jev-latest`）。 |
| `planner` | 使用同一视觉规划模型在无标记截图上独立复核点击位置，不依赖额外决策服务。 |

任务进行中可以说 **「改口，标题照旧，改选晚场」**（英文 `Revise: keep the title but use the evening slot.`），识别为改口后会作废待确认的旧动作并基于当前画面重新规划。

**从 v0.4.0 升级提示：** 新版已全面切换为本机 Sherpa ONNX 语音识别，并移除了 **Gemini Live** 与 **OpenAI Realtime** 音频直连。此前保存了 Gemini 连接的用户请在 **更多设置 → 模型连接** 中改选受支持的服务商并重新测试。

## 隐私策略（Privacy policy） {#privacy-policy}

Open Skydive 不包含统计埋点、崩溃上报或后台遥测。除非由用户或安装/运行该程序的人员明确请求，本程序不会向任何其他网络系统传输信息：

- **离线练习与本地指令：** 语音识别（Sherpa ONNX）与本地 OCR（Tesseract）均在本机运行，不发起任何网络请求。
- **可选语音包下载与更新检查：** 点击 **下载语音包**（或运行 `install-voice`）时，仅从 [GitHub Releases](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)（或用户自行配置的 `SKYDIVE_GITHUB_MIRRORS` / `SKYDIVE_VOICE_URL`）拉取固定 SHA-256 的 Sherpa ONNX 模型压缩包。点击 **设置 → 检查更新**（或开启 **自动检查更新**）时，向 GitHub Releases 查询公开版本清单并校验 SHA-256。
- **用户主动连接的模型服务：** 当您连接并启用远程模型后，Open Skydive 仅将当前模式所需的输入（见下表）发送至您选定的服务端点——例如 [DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)、[OpenAI](https://openai.com/policies/privacy-policy/)、[Anthropic](https://www.anthropic.com/legal/privacy)、[OpenRouter](https://openrouter.ai/privacy)、双脑/MCP 模式下的托管 Valen-Decision 服务，或您自建的本地/自定义端点。API 密钥默认仅驻留内存，除非您主动勾选操作系统加密保存。

### 各模式发送的数据

| 模式 | 发送给服务商的数据 |
| --- | --- |
| 本地指令 | 无。可选 Tesseract OCR 与 Sherpa ONNX 语音识别均在本机运行。 |
| Valen-Decision（双脑默认 & MCP） | 向 `https://api.valen-team.workers.dev`（或自定义 `VALEN_API_URL`）发送工作区截图与指令/转写，用于意图路由、`bbox` 定位、风险评估与结果核验。默认托管接口无需 API Key。 |
| DeepSeek 视觉（`deepseek-flash`） | 发送截图、指令、转写片段与近期操作；若开启提前定位，打开麦克风即发送一张主屏截图。音频留在本机。 |
| OpenAI / Anthropic / OpenRouter / 兼容视觉服务 | 向所选服务商发送截图、指令、转写片段与近期操作。音频留在本机。 |
| macOS 辅助功能可选共享（单脑视觉） | 默认关闭且跨重启不保存。在当前会话中主动勾选 **共享可见控件信息（辅助功能）** 后，还会向所选单脑视觉模型端点发送工作区内可见控件的名称、父级上下文、角色、状态和归一化几何信息；输入框正文与密码字段保留在本机，每次控件点击均需逐次确认。关闭开关、切换范围/模型/连接或设置 `SKYDIVE_AX_TREE=0` 即停止采集。 |
| Ollama / LM Studio | 仅向本机服务（或私网 IP 局域网服务）发送截图与指令。 |
| DeepSeek Flash 文本模式（`deepseek-v4.1-flash`） | 发送指令、近期历史及本地 Tesseract OCR 识别的文字与坐标（或画布控件）。桌面使用需安装 Tesseract；可选任务核验通过 `SKYDIVE_GOAL_DECIDER` 配置（默认关闭）。 |

文本请求失败绝不会自动回退到截图模式。展开任务摘要可查看耗时、动作数与 Token 用量；**重置记忆** 清理近期对话记录，**清除连接** 移除已保存密钥并恢复启动配置。

## 接入 Coding Agent（MCP）

Open Skydive 内置零依赖 stdio MCP 服务（`desktop/mcp.mjs`），支持 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode**。完整配置与工具清单见[接入 Coding Agent（MCP）](/open-skydive/start/mcp/)。

## 从源码运行 {#run-from-source}

需要图形桌面、**Node.js 22.12+** 与 npm（保持可选平台依赖启用）：

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci
npx install-electron
npm start
```

常用命令：

- `npm run doctor`（或 `npm run doctor -- --json`）— 检查 Node、Electron、语音包、Tesseract OCR、显示环境与已配置服务商
- `npm run mcp` — 启动 stdio MCP 服务（`desktop/mcp.mjs`）
- `npm run demo` — 在本地启动浏览器练习画布
- `npm run build:demo` — 重新生成单文件离线 HTML 画布
- `npm run voice:install` — 下载并校验本地中英文语音包
- 启动环境变量说明见 [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example)，请勿将密钥提交进仓库或安装包。

测试套件与回放工具见[测试与实录复现](/open-skydive/reference/testing/)，三平台安装包构建见[从源码打包](/open-skydive/start/packaging/#build-from-source)。

[会话控制器](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs) 会拒绝过期审批并将单次模型任务限制在 12 轮规划、36 个动作内；[动作协议校验](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs) 在派发前严格检查每一条模型输出。
