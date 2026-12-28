---
title: "模型、单双脑与隐私"
description: "配置视觉模型与 Codex 推理强度，选择单双脑和审批策略，了解 Gemini Live、OpenAI Realtime 与千问实时会话（Qwen Live）的数据共享范围。"
---

# 模型、单双脑与隐私

## 配置视觉模型 {#model-setup}

在欢迎页点 **连接真实桌面**（若在练习画布中，先点 **返回首页**）。切换服务商会清空尚未保存的密钥。在 **v0.6.3** 中，连接配置改为四意图卡片（**使用 ChatGPT 账号**、**使用 API Key**、**连接已有本机服务** 与 **自定义端点**），中途取消或不勾选记住开关都会保留原已保存连接。应用会在本机根据密钥前缀推荐服务商；遇到 `sk-` 等多个服务共用的前缀时，会在测试前请你确认接收方。打开 **更多设置 → 模型连接** 可查看全部服务商：

- **OpenAI（首次连接默认）：** 默认使用 `gpt-6.1-terra` 并启用 `low` 推理档（`SKYDIVE_EFFORT=low`）。点 **创建 OpenAI API 密钥**，粘贴来自 [OpenAI API 密钥页面](https://platform.openai.com/api-keys) 的密钥并确认该项目能访问所选模型，再点 **测试连接**。如需改选 `gpt-6-luna`、`gpt-6.2-sol` 或 **手动输入模型 ID**（需支持 Responses API 的图片输入与 JSON 输出），打开 **更多设置 → 模型连接**。
- **DeepSeek：** 自动选择 DeepSeek V4.1 Flash（`deepseek-flash`）。从 [DeepSeek API 密钥页面](https://platform.deepseek.com/api_keys) 复制密钥粘贴并点击 **测试连接**。
- **Gemini Vision：** 粘贴 Google AI Studio 密钥并点击 **测试连接**（也可配置 `GEMINI_API_KEY` 与可选 `GEMINI_MODEL`）。v0.6.3 内置 `gemini-helium`（默认）、`gemini-4-hydrogen`、`gemini-4-neon` 和 `gemini-4-carbon` 预设，并启用 `LOW`/`MINIMAL` 推理档。
- **Anthropic Claude、OpenRouter 与 NVIDIA NIM：** 均在 **模型连接** 中提供独立选项（`ANTHROPIC_API_KEY` 默认 `claude-sonnet-4-6`、`OPENROUTER_API_KEY` 与 **NVIDIA NIM** 视觉预设）。
- **本机模型（Ollama / LM Studio）：**
  - **自动发现：** 在欢迎页依次点 **连接真实桌面 → 连接已有本机服务**（或在 **更多设置 → 模型连接** 点 **检测本机模型**），应用直接只读探测回环 `127.0.0.1:11434`（Ollama）与 `127.0.0.1:1234`（LM Studio），不经过代理、不跟随重定向，也绝不代你下载模型或启停本机服务。点 **重新检测** 刷新，点 **验证并选用** 使用内置蓝方块图片测试视觉输入。
  - **手动设置：** 先在本机启动 Ollama 或 LM Studio，填入已安装的视觉模型 ID 并沿用预填本机地址，无需鉴权时密钥可留空。如需纯本机处理，请选用本地部署模型、切换为 **单脑** 并关闭云端功能（远端 **双脑** 复核会把截图发给界面显示的复核方）。
- **ChatGPT / Codex 账号：** 选择 **使用 ChatGPT 账号** 可手动触发 **准备官方登录组件**（按需下载固定版本的官方 `openai/codex` CLI 并校验 SHA-256 写入应用私有目录及隔离 `HOME`，绝不修改系统 `PATH` 或 `~/.codex`）或 **离线导入组件包**，随后点 **登录 ChatGPT 账号**（已登录时可直接 **沿用已有登录**）。连接测试会向 OpenAI 发送内置蓝方块测试图与提示词；执行任务时通过本机 `codex app-server` 将截图和任务上下文发往 Codex 服务并消耗账号额度（默认 `SKYDIVE_CODEX_EFFORT=low`）。只读会话禁用外部工具、MCP、网页搜索与本地历史记录（不支持流式预览与 AX；已在 macOS 验证 `codex-cli 0.172.0`，Windows 和 Linux 待验证）。 在 **更多设置 → 模型连接** 中先选 Codex 模型，再从该模型支持的选项中选择 **Codex 推理强度**。
- **自定义端点。** 选择 **Responses**（`/v1/responses`）或 **Chat Completions**（`/v1/chat/completions`），填写服务地址、准确的模型 ID 和 API 密钥。若 Chat Completions 服务使用 `127.0.0.1` 等本机回环地址，可在 **更多设置 → 模型连接** 中留空密钥。公网服务须使用 HTTPS。点击 **测试连接** 时，应用向视觉端点发送内置蓝方块测试图和固定提示词，检查图片输入与 JSON 输出，不会截取桌面。Responses 下的 `deepseek-v4.1-flash` 及带四位数字后缀的变体沿用 OCR 文本路径。若该部署支持图片输入，可改选 Chat Completions。

已配置视觉模型的用户下次启动通常会直接显示**悬浮控制栏**。需要时点 **解锁已保存的连接**，核对接收方后可先输入指令再点授权按钮；启动和解锁都不会自动截屏或录音（唤出面板时是否自动收音由托盘设置控制）。点 **返回首页** 可回到欢迎页。

**HTTP 与内网端点说明：** 公网远程服务必须使用 HTTPS；明文 HTTP 仅限 `localhost` / `127.0.0.1` 与私网 IP 字面量（`10.x.x.x`、`172.16–31.x.x`、`192.168.x.x`）。

### 测试连接、选择共享范围与密钥存储

1. 点击 **测试连接**。视觉通道会发送内置测试图和固定短文本验证图片输入与 JSON 输出（不会截取你的桌面，云端接口可能产生 API 费用）。
2. 连接多块显示器时可选择 **目标显示器**（欢迎页上为 **共享屏幕**）。共享整块所选屏幕时，核对服务商与权限后点击 **允许截图并开启桌面控制**；只共享部分画面时，打开 **更多设置** 应用连接，再点 **框选工作区** 框住目标窗口并点 **允许截图并控制**。
3. 界面中填写的密钥默认仅在本次运行有效；系统支持加密存储时可勾选记住密钥。从源码运行时可将 [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example) 复制为 `.env` 配置模型（应用内已保存并加载的连接优先于 `.env` 模型配置；文件末尾的 `SKYDIVE_AX_TREE=0`、`SKYDIVE_CODEX_PATH`、`SKYDIVE_SPEECH_WARMUP=0`、`SKYDIVE_MCP_*`、`SKYDIVE_WAYLAND_PORTAL=0` 等进程级开关需在启动环境中设置）。

![欢迎页可一键体验、设置语音或连接真实桌面](/img/open-skydive/launch-zh.png)

## 选择单脑/双脑与三档审批策略 {#approval}

在连接页展开 **执行选项**（也可在此开启 **只标注，不操作**），或在设置的 **执行模式** 中切换：

- **单脑（Single）：** 由一个视觉模型直接规划下一步，配置最简单、请求次数最少，建议初次使用时优先尝试。
- **双脑（Dual）：** 在视觉规划模型之外，默认将无标记工作区截图和语音转写发送给独立决策模型 **Valen 4B**（`valen-4b`），并行判断语音意图、独立定位点击目标、评估操作风险并核验可见结果。两边定位不一致时会直接拦截点击，切换主规划模型时保留独立决策服务配置。

使用桌面视觉模型且关闭 **只标注，不操作** 时，可选择 **审批档位**（全新配置默认为 **智能审批**；本地指令与 MCP 操作各有独立审批规则）：

| 审批档位 | 行为说明 |
| --- | --- |
| **每次询问**（`always`） | 每次真实点击、拖动、键入和按键都需明确确认，禁用自动倒计时与合并批准。 |
| **智能审批（推荐）**（`smart`） | 自动执行经核验的低风险步骤。**双脑**模式下，自动点击还需复核方在无标记截图上独立定位到同一目标并判定为低风险；输入文字需单独判定，复核失败绝不降级为单脑自动点击。 |
| **Turbo（仅本次生效）**（`turbo`） | 支持单脑和已启用快脑风险复核的双脑。处理文字指令时，可自动执行编辑、导航、非敏感拖动和普通单行聊天消息发送。双脑下，每次点击、按键、输入或拖动都需单独判定为低风险，点击还需独立定位一致。点击发送或按 Enter 发送时，消息须与本次任务输入的草稿一致。切换范围、退出桌面控制或重启都会清除 Turbo。 |

**三档共用的硬安全底线：** **智能审批**与**每次询问**在发送消息前均需确认；**全部三档**对通过保存工作流发送消息、群发或发送含密钥的草稿、删除、支付、发布、授权、终端输入、操作敏感控件或受保护区域、使用危险快捷键以及输入多行文本始终要求人工确认。自 **v0.6.5** 起，仅本次生效的 **Turbo** 模式下，单条已完成的离线语音指令（如“给小李发送晚上好”）在核对收件人与刚在同一窗口输入的单行草稿一致后可自动发送一次（双脑仍需通过风险/定位复核；实时语音或指令含糊仍需确认）。

启动前通过环境变量 `SKYDIVE_DUAL_DECIDER`（源码版也可写入 `.env`）并重启可切换双脑决策复核方：

| `SKYDIVE_DUAL_DECIDER` | 接收方与模型 |
| --- | --- |
| `valen`（默认） | 托管 Valen 服务（`https://api.valen-team.workers.dev`）或自定义 `VALEN_API_URL`，默认使用 `VALEN_MODEL=valen-4b`，支持可选 `VALEN_API_KEY`。 |
| `decisions` | 任意兼容 `/v1/decisions`（`choice` 与 `bbox`）的独立服务，配置 `DECISION_BASE_URL`、`DECISION_MODEL` 及可选 `DECISION_API_KEY`。 |
| `jev` | 直连 TypeSafe 官方 `/v1/systemone`，需配置自己的 `TYPESAFE_API_KEY`（或 `JEV_API_KEY`）和 `JEV_MODEL`（默认 `jev-latest`）。 |
| `planner` | 使用同一视觉规划模型在无标记截图上独立复核点击位置，不依赖额外决策服务。 |

任务进行中可以说 **「改口，标题照旧，改选晚场」**（英文 `Revise: keep the title but use the evening slot.`），识别为改口后会作废待确认的旧动作并基于当前画面重新规划。

## 可选 Gemini Live 与 OpenAI Realtime 实时语音 {#gemini-live}

云端实时语音引擎**默认关闭**，独立于本机 Sherpa-ONNX 离线语音识别：

1. **Gemini Live：** 配置 `GEMINI_API_KEY`（可选 `GEMINI_LIVE_MODEL`，默认 `gemini-live-1`）。打开 **实时语音**，阅读数据共享说明后点 **连接**。麦克风音频将持续发往 Google（可能产生 API 费用）；纯语音模式不会发送画面，也不能操作桌面。
2. **OpenAI Realtime（v0.6.3）：** 需配置官方 `OPENAI_API_KEY`（不支持代理 `AUTH_TOKEN`、自定义 `OPENAI_BASE_URL` 或 ChatGPT 订阅登录；可选 `OPENAI_REALTIME_MODEL=gpt-realtime`、`OPENAI_REALTIME_VOICE=alloy`）。确认数据共享说明后通过原生 WebSocket 直连 `wss://api.openai.com/v1/realtime`，经 `AudioCoordinator` 与本机麦克风、PTT 和离线播报严格互斥。
3. **单独授权共享画面：** 如需让实时语音看到屏幕，先开启桌面视觉或 **只标注，不操作**，核对所选显示器或框选区域，再单独授权 **共享选区画面（允许受控桌面动作）**。只标注模式禁止输入；控制模式下的操作仍需通过会话核验，并遵守当前审批档位与双脑设置。
4. 点 **断开连接**（或隐藏到系统托盘）即可立即结束连接。

### 千问实时会话（Qwen Live） {#qwen-live}

1. 打开 **设置 → 实时语音 → Qwen Live**，填写百炼 API 密钥与北京地域业务空间 ID 并点击 **测试连接**（仅检查握手，不开麦、不截屏也不控制桌面）；勾选 **使用系统加密存储** 可在重启后保留（源码运行也可在 `.env` 配置 `DASHSCOPE_API_KEY` 与 `DASHSCOPE_WORKSPACE_ID`）。其他端点配置见[千问连接指南](https://github.com/Valen-Team/open-skydive/blob/v0.6.7/docs/getting-started.zh-CN.md#qwen-live)。
2. 如需控制桌面，先选显示器或工作区，将输入方式设为 **Qwen Live** 并应用。点 **连接 Live** 打开设置面板。在 **指令来源** 中选择 **文字**、**麦克风** 或 Windows 上的 **模拟语音**。核对数据共享说明后再点 **连接**。文字和模拟语音不会打开麦克风。
3. 单独勾选 **共享选区画面**，直接关闭设置即可下达指令。再次应用设置会断开会话。请逐次确认动作。按 **Esc** 结束会话，重新连接后需要再次授权共享画面。

## 隐私策略（Privacy policy） {#privacy-policy}

Open Skydive 不包含统计埋点、崩溃上报或后台遥测。除非由用户或安装/运行该程序的人员明确请求，本程序不会向任何其他网络系统传输信息：

- **离线练习、本地指令与本机语音/播报：** 安装包内置的 Sherpa-ONNX 中英语音识别（含后台预热与 12 秒短语自测）、可选本机 Whisper Base + Silero VAD 多语言离线解码、本地控件编号（**允许在本地读取控件（辅助功能）**）、本地 Tesseract OCR 与可选系统离线语音播报均在本机运行，不发起任何网络请求。
- **可选组件下载与更新检查：** 按需下载可选 `838 MB` Qwen3-ASR 0.6B 或 `198 MB` 多语言 Whisper 语音包（或从源码下载 `134 MB` 语音包）、手动触发 **准备官方登录组件**（Codex CLI）或点击 **设置 → 检查更新**（含 **自动检查更新**）时，仅从 [GitHub Releases](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)（或用户自行配置的 `SKYDIVE_GITHUB_MIRRORS` / `SKYDIVE_VOICE_URL` / `SKYDIVE_MULTILINGUAL_VOICE_URL` / `SKYDIVE_QWEN3_VOICE_URL` / `SKYDIVE_CODEX_DOWNLOAD_URL`）拉取公开归档/清单并校验固定 SHA-256。
- **用户主动连接的模型、实时语音与后台检索服务：** 当您连接并启用远程模型、实时语音或实验性后台检索后，Open Skydive 仅将当前模式所需的输入（见下表）发送至您选定的服务端点，例如 [OpenAI](https://openai.com/policies/privacy-policy/)（API、Realtime 或 Codex CLI）、[DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)、[Google Gemini](https://ai.google.dev/gemini-api/terms)、[Anthropic](https://www.anthropic.com/legal/privacy)、[OpenRouter](https://openrouter.ai/privacy)、阿里云百炼（Qwen Live）、NVIDIA NIM、双脑/MCP 模式下的托管 Valen-Decision 服务，或您自建的本地/自定义端点。在应用内填写的密钥默认仅驻留内存，除非您主动勾选操作系统加密保存。

### 各模式发送的数据

| 连接 / 模式 | 发送给服务商的数据 |
| --- | --- |
| 离线画布、本地指令、免 Key 试用与控件编号 | 无。截图、本地 AX 控件读取、麦克风音频、可选 Tesseract OCR、内置 Sherpa-ONNX 语音、可选 Whisper Base 语音包与离线播报均留在本机。 |
| Valen-Decision（双脑默认 & MCP） | 向 `https://api.valen-team.workers.dev`（或自定义 `VALEN_API_URL`）发送无标记工作区截图与指令/转写，用于意图路由、`bbox` 定位、风险评估与结果核验。默认托管接口无需 API Key。 |
| OpenAI / Gemini Vision / Anthropic / OpenRouter / NVIDIA NIM / 自定义视觉服务 | 向所选服务端点（Gemini Vision 为 `generativelanguage.googleapis.com`）发送所选屏幕或选区截图、指令、转写片段与近期操作。语音留在本机。 |
| DeepSeek 视觉（`deepseek-flash`） | 同上发往 DeepSeek；若开启提前定位，打开麦克风即发送一张截图。语音留在本机。 |
| ChatGPT / Codex 账号（`codex app-server`） | 通过本机官方 Codex CLI（隔离 `HOME`）将共享截图和任务上下文发往 Codex 服务并消耗账号额度；只读会话禁用外部工具、MCP、网页搜索与本地历史记录。 |
| Gemini Live 与 OpenAI Realtime（按需开启，默认关闭） | 开启期间向 Google（Gemini Live）或 `wss://api.openai.com/v1/realtime`（OpenAI Realtime）实时发送麦克风音频；仅在另行确认画面共享后才发送所选屏幕或选区帧。 |
| [千问实时会话（Qwen Live）](#qwen-live) | 阿里云百炼接收文字或音频输入以及工具结果。共享显示器或选区需单独授权。共享期间默认每秒采样一次，跳过未变化的画面。输入文字指令时会重新采集画面。可能产生 API 费用。 |
| 实验性后台浏览器检索（按需开启，默认关闭） | 独立无登录临时浏览器仅访问用户逐次批准的域名与查询词执行只读检索；不复用个人登录态，不抢焦点、不改剪贴板，遇验证码/登录墙/越域重定向/下载/POST 写入立即停止，绝不回退前台。 |
| 本机 Ollama / LM Studio | 自动发现仅只读扫描本机回环 `127.0.0.1:11434` 与 `127.0.0.1:1234`（不走代理、不跟随重定向，绝不代为下载或启停服务）。在**单脑**且关闭云端功能时，截图与指令仅发往本机服务。 |
| 辅助功能控件元数据（本地读取与单脑模型共享分离） | **允许在本地读取控件（辅助功能）**仅留在本机用于离线 1–48 控件编号与本地工作流。**共享可见控件信息（辅助功能）**需按会话单独开启（默认关闭，重启或切换范围/模型/连接时清除，`SKYDIVE_AX_TREE=0` 可禁用），在**单脑**视觉模式（含流式）下跨 macOS AX、Windows UIA 与 Linux AT-SPI（物理 Windows/Linux 真机验证待实测）附带过滤后的控件名称、父级上下文、角色、状态与归一化几何信息；AX 元数据会过滤输入值，但截图中仍可能包含可见文字，共享前请将敏感窗口排除在选区外。 |
| Windows 输入恢复 | 逐次授权后，Windows UI 自动化接口在本机比对焦点输入框与已批准的文字。核验模块返回状态或匹配长度。共享画面中仍可能包含可见文字。 |
| DeepSeek Flash 文本模式（`deepseek-v4.1-flash`） | 发送指令、近期历史及本地 Tesseract OCR 识别的文字与坐标（或画布控件）；可选任务核验通过 `SKYDIVE_GOAL_DECIDER` 配置（默认关闭）。 |
| 应用级隐私规则（允许 / 仅观察 / 排除） | 规则仅存于本机应用数据。被排除的应用窗口会自动遮挡像素并阻断辅助功能、OCR、选中文本、实时语音与 MCP 桥接；若无法可靠核验可见窗口，共享会自动暂停。 |
| 本机文档工具（Excel / Word / PPT / PDF）与日历草稿 | 可选独立 Python 环境在本机运行（`~/.cache/open-skydive/document-runtime`），子进程自动剥离 API 密钥；源文件只读，修改经预览确认后另存副本。日历解析与 `.ics` 导出均在本机完成，macOS EventKit 仅在确认后写入。 |
| 私有本机 MCP 桥（v0.6.6+） | 默认使用当前用户私有的 Unix 域套接字（macOS/Linux）或命名管道（Windows），带会话过期机制且零 TCP 监听端口；仅在外部 MCP 客户端主动发给其模型时传出工具结果。 |

文本请求失败绝不会自动回退到截图模式。隐藏到系统托盘会立即停止收音、抓屏、播报、实时语音和桌面桥接访问。展开任务摘要可查看耗时、动作数与 Token 用量；**重置记忆** 清理近期对话记录，**清除连接** 移除已保存密钥并恢复启动配置。

## 接入 Coding Agent（MCP）

Open Skydive 内置零依赖 stdio MCP 服务（`desktop/mcp.mjs`），提供 `--status`、`--print-config` 与按需开启的本机桥接自动发现（`bridge.json`），支持 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode**。完整配置与权限边界见[接入 Coding Agent（MCP）](/open-skydive/start/mcp/)。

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

- `node tools/doctor.mjs --json`（或 `npm run doctor`）— 只读检查 Node、Electron、语音包、离线播报、Tesseract OCR、显示后端与已配置服务商，不截屏也不输出密钥（macOS 实时系统权限请在应用内的 **环境与权限自检** 中查看）
- `node desktop/mcp.mjs --status` / `node desktop/mcp.mjs --print-config claude` — 检查 MCP 桥接状态并生成客户端配置片段（`npm run mcp` 启动 stdio 服务）
- `npm run demo` — 在本地启动浏览器练习画布
- `npm run build:demo` — 生成 `out/open-skydive.html`（加 `-- --docs` 同步刷新 `docs/field-guide.html` 与 `docs/field-guide-zh.html`）
- `npm run voice:install` — 下载并校验本地中英文语音包
- 启动环境变量说明见 [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example)，请勿将密钥提交进仓库或安装包。

测试套件与回放工具见[测试与实录复现](/open-skydive/reference/testing/)；Linux X11 / Wayland 说明、三平台安装包与可选源码 AppImage 构建见[从源码打包](/open-skydive/start/packaging/#build-from-source)。

[会话控制器](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs) 会拒绝过期审批并将单次模型任务限制在 12 轮规划、36 个动作内；[动作协议校验](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs) 与[硬安全底线](https://github.com/Valen-Team/open-skydive/blob/main/src/safety-floor.mjs)会在派发前严格检查每一条模型输出。
