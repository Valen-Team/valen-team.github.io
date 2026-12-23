---
title: "性能与全双工基准"
description: "Open Skydive 30 项公开基准套件、全双工语音控制、单脑与双脑决策基准、流式动作反馈、打包版 Chrome 实测、Linux X11 点击延迟与本地 OCR 复用实测数据。"
---

# 性能与全双工基准

## 30 项公开基准套件（v0.6.3）

在 `npm ci` 后使用 Node 24 运行 [`tools/benchmark-suite.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-suite.mjs)，可按证据来源分层复现自动化覆盖与耗时检查（加 `--skip-speech` 跳过语音计时，或加 `--baseline <v0.6.2.json>` 在同机对比早期版本）：

```sh
node tools/benchmark-suite.mjs --out-json out/bench.json --out-md out/bench.md
```

### 同机 macOS 对比（v0.6.2 vs v0.6.3 特性树）

在 macOS 26.7.3（`arm64`，Apple M2，16 GiB RAM，Node v24.2.0，134 MB 本地 Zipformer 语音包）上对比 **v0.6.2 发布标签**（`359eb29`）与 [#165](https://github.com/Valen-Team/open-skydive/pull/165) 合入后的源码树（`9e99be9`，已随 **v0.6.3** 发布）：

| 类别 | 任务数 | v0.6.2 通过 | v0.6.3 特性树通过 | 证据来源 |
| --- | ---: | ---: | ---: | --- |
| 本地短语音指令 | 5 | 5 | 5 | 4 项受控夹具，1 项协议模拟 |
| 控件编号与同名消歧 | 5 | 0 | 5 | 5 项协议模拟 |
| 单步视觉或控件定位 | 5 | 3 | 5 | 1 项受控夹具，4 项协议模拟 |
| 停顿、改口与取消 | 5 | 5 | 5 | 3 项受控夹具，2 项协议模拟 |
| 多步任务与工作流重放 | 6 | 3 | 6 | 6 项协议模拟 |
| 逐步教学与后台检索 | 4 | 0 | 4 | 2 项受控夹具，2 项协议模拟 |
| **合计** | **30** | **16** | **30** | **两次运行均 0 失败（v0.6.2 有 14 项未支持）** |

其中 `controlled_fixture` 由 **8/10 升至 10/10**，`simulated_protocol` 由 **8/20 升至 20/20**，**重复输入为 0**、**取消后误动作数为 0**（两组模拟序列平均 **0.5 次确认**）。两轮运行均不含 `real_device` 或 `external_service` 任务；上述总数反映自动化覆盖率，真实桌面成功率仍待实测。

| 耗时指标（ms） | 证据来源 | 每版样本数 | v0.6.2 P50 / P95 | v0.6.3 特性树 P50 / P95 |
| --- | --- | ---: | ---: | ---: |
| 首次本地指令规划 | `controlled_fixture` | 1 | 0.77 / 0.77 | 1.87 / 1.87 |
| 语音冷启动（加载 ONNX） | `real_device` | 1 | 1499.83 / 1499.83 | 1730.67 / 1730.67 |
| 语音热启动（重置流） | `real_device` | 9 | 0.40 / 0.45 | 0.37 / 0.63 |
| 合成语音结束到首个正确本地提案 | `controlled_fixture` | 3 | 110.18 / 128.78 | 115.49 / 125.17 |
| 光标借用与归位 | `simulated_protocol` | 15 | 17.19 / 17.44 | 17.17 / 17.60 |
| 审核态按 Esc 或停止 | `simulated_protocol` | 15 | 0.11 / 0.29 | 0.18 / 0.31 |

### v0.6.3 新增能力验证与待真机实测矩阵

| 能力模块（v0.6.3） | 已验证证据（自动化 / 夹具 / 同机） | 待真机实测项 |
| --- | --- | --- |
| **Windows UIA 采集器**（`#144`） | 单元与协议测试覆盖 COM/UIA 属性过滤、密码脱敏、受保护区域、150 ms 预算、遮挡检查及与 `ValuePattern`/`TextPattern` 隔离（`simulated_protocol`）。 | 物理 Windows 10/11 x64 桌面下的 Win32、UWP、Chromium/Electron 应用、高分多屏与 UAC 提权窗口边界。 |
| **多语言 Whisper Base + Silero VAD 语音包**（`#145`） | 覆盖清单、SHA-256 校验、原子安装回滚、`.tar.bz2` + `silero_vad.onnx` 离线导入与路由测试（`simulated_protocol` / `controlled_fixture`）；采用 VAD 分段离线解码（`streaming: false`）。 | 真实 macOS / Windows / Linux 硬件上的孟加拉语（`বাংলা`）、印地语（`हिन्दी`）及多语混说麦克风词错率（WER）与 P50/P95 延迟。 |
| **Linux AT-SPI 运行时接入**（`#146`） | 单元与协议测试覆盖 AT-SPI 生命周期、预算控制、敏感字段脱敏与本地读取/模型共享隔离（`simulated_protocol`）。 | 启用 `AT-SPI` 的物理 Linux x64 X11 及 GNOME/KDE Wayland 桌面上的 GTK、Qt、Firefox 与 Chromium 应用。 |
| **实验性后台浏览器检索**（`#147`） | 单元、协议与本地回环夹具测试覆盖逐次域名/查询词审批、无登录隔离、零焦点与剪贴板影响、验证码/登录墙/POST/下载/越域重定向拦截及禁止回退前台（`controlled_fixture` / `simulated_protocol`）。 | 打包版应用在真实网络延迟与反爬挑战下访问公开 HTTPS 网站。 |
| **逐步教学（`只标注，不操作`）**（`#148`） | 状态机、零输入护栏、暂停/**继续引导**、切换共享区停止与受控 HTML 夹具测试（`controlled_fixture`）。 | 真实第三方桌面应用配合云端视觉模型与自然人工节奏。 |
| **OpenAI Realtime 与 Gemini Live** | 协议、隐私说明、独立屏幕共享确认与 `AudioCoordinator` 音频互斥自动化测试。 | 真实计费云端端点（`wss://api.openai.com/v1/realtime`、Gemini Live）及物理桌面上的跨应用 **Smart** / **Turbo** 确认次数统计。 |

## v0.6.4 桌面工作流与验证边界

下文基准测试记录了各次实测对应的具体版本与环境；**v0.6.2** 新增桌面能力的运行机制与真机验证状态如下：

| 能力模块 | 运行时机制 | 验证与测量状态 |
| --- | --- | --- |
| **三档审批策略** | [三档审批](/open-skydive/start/models-and-privacy/#approval)作用于桌面视觉：`always` 对点击、拖动、键入和按键逐次确认；`smart` 自动放行经核验的低风险步骤（双脑自动点击还需无标记原图独立定位一致且获低风险票）；`turbo` 仅本次会话生效，支持单脑及启用快脑风险复核的双脑。敏感操作在所有档位均需确认。 | 单元与会话测试已覆盖审批判定与硬安全底线；跨应用人工确认次数分布尚未统计。 |
| **虚拟指针与多屏选区** | 在 macOS、Windows 与 X11 上由透明叠加层显示蓝色目标指针；点击前复核焦点、显示器边界与接管状态，短暂借用系统光标并在未接管时归位（用户操作会取消归位）。拖动、滚动与悬停走原生路径。 | 光标借还位移耗时与点击分位数尚未单列测量（早期 X11 基准早于光标归位机制）。 |
| **本机语音预热与离线播报** | 预热在不打开麦克风的前提下预加载已安装的 Sherpa-ONNX 识别器（`SKYDIVE_SPEECH_WARMUP=0` 可关闭）；可选离线播报调用 `say`、SAPI、`spd-say` 或 `espeak-ng`，外放模式暂停收音，耳机模式支持开口打断。 | 真机预热节省耗时与打断静音延迟尚未单列测量；`SKYDIVE_TIMINGS=1` 会记录 `ttsStop`。 |
| **Gemini Vision 与 Codex CLI** | Gemini Vision 在 v0.6.3 默认升级为 `gemini-helium`（v0.6.2 为 `gemini-2.5-flash`，支持流式反馈与单脑 AX）；Codex 通过只读本机 `codex app-server`（v0.6.3 使用隔离 `HOME`）发送图片与任务上下文并消耗账号额度（禁用流式预览与 AX）。 | 暂无横向时延对比；Codex CLI 已在 macOS 验证 `codex-cli 0.172.0`（Windows 与 Linux 待验证）。 |
| **Gemini Live** | 主动开启后将麦克风音频流式发往 Google；执行桌面动作需另行授权屏幕共享，并遵循当前审批档位与双脑设置。 | 真机实时语音、打断与动作延迟尚未测量。 |
| **实时任务中断** | 追问期间保持暂停。继续前重新观察并确认动作。Qwen Live 需要单独授权画面共享并逐次审批。 | [离线测试](/open-skydive/reference/testing/#recovery-tests)覆盖模拟事件，尚无真实云端延迟数据。 |
| **Windows 输入恢复** | 用户授权后，在本机核对支持的输入框，再提议补写缺失的文字。 | 模拟 UIA 与编辑器测试覆盖完整、部分及无法核验的输入。不同控件的支持情况有差异。 |
| **Linux Wayland 与 AppImage** | Wayland 默认通过 XDG Desktop Portal ScreenCast 共享画面用于标注；指针注入需经验证的全局急停快捷键与 RemoteDesktop 权限，禁用键盘注入、光标归位与 XWayland 回退。[AppImage 打包](/open-skydive/start/packaging/#build-from-source)独立于显示后端。 | 已由协议与包结构测试覆盖；全新 Linux x64 主机上的 GNOME/KDE Wayland 会话与 AppImage 启动仍待真机验证，完整控制请使用 X11。 |

## 全双工控制链路

语音识别、画面采集与动作规划并发运行。**单脑**与**双脑**模式均使用本机流式语音识别（Sherpa ONNX）与原生视觉模型；仅打开应用不会启动麦克风或屏幕共享。

1. **音频采集：** [AudioWorklet](https://github.com/Valen-Team/open-skydive/blob/main/ui/audio-worklet.js) 每次投递 160 个 16 kHz 单声道采样点（10 ms 音频），本机实时产出局部转写。
2. **提前规划：** [增量规划器](https://github.com/Valen-Team/open-skydive/blob/main/desktop/incremental.mjs) 可在说话结束前发送稳定的局部转写与最新截图；指令改口、画面变化或焦点切换会使旧草稿立即作废。
3. **边说边执行：** 草稿本身不会触发点击。[步骤控制器](https://github.com/Valen-Team/open-skydive/blob/main/desktop/voice-flow.mjs) 最多支持 8 个分句，遇到明确连接词（如 “then” 或 “然后”）且前缀稳定后可提前放行前序步骤；最后一句仍等待语音结束，连续执行遵循当前审批策略。
4. **双脑独立核验：** [决策模型入口](https://github.com/Valen-Team/open-skydive/blob/main/desktop/decision-provider.mjs) 读取无标记原图（不看规划模型的建议点），并行完成目标定位与风险评估。只有画面哈希、手势与落点严格一致时才复用提前风险判断；两边分歧时直接阻止点击。
5. **语音接管：** 持续人声活动（RMS 0.015 持续 50 ms，静音 200 ms 复位）在首字转写到达前即可冻结待审批点击，并交给意图分类器判断是否改口；驱动会在恢复前重查目标并拦截已中断的按下操作。
6. **结果反馈与流式规划：** 在 **Fast** 模式下，DeepSeek、Chat Completions、Responses、Anthropic 与 Gemini Vision 均支持 [SSE 流式动作反馈](https://github.com/Valen-Team/open-skydive/blob/main/desktop/action-stream.mjs)，提前预览标注并让点击审核与尾包生成重叠；输入后立即采样观察（必要时 50 / 150 ms 重试），画面无变化时阻止提前宣称完成。

启动前设置 `SKYDIVE_TIMINGS=1` 可输出各阶段毫秒日志（`firstPartial`、`speechEndpoint`、`clauseLead`、`rollingStart`、`streamFirstAction`、`approval`、`visualReviewer`、`decisionSpeech`、`decisionTarget`、`decisionRisk`、`decisionReplan`、`riskReused`、`ttsStop`）。

## 决策服务商 {#decision-providers}

通过启动环境变量 `SKYDIVE_DUAL_DECIDER`（源码版也可写入 `.env`）切换并重启：

| 取值 | 接收方与模型 |
| --- | --- |
| `valen`（默认） | 托管 Valen（`https://api.valen-team.workers.dev`）或 `VALEN_API_URL`，默认 `VALEN_MODEL=valen-4b`，支持可选 `VALEN_API_KEY`。 |
| `decisions` | 任意独立 `/v1/decisions` 服务（支持 `choice` 与 `bbox`），配置 `DECISION_BASE_URL`、`DECISION_MODEL` 及可选 `DECISION_API_KEY`。 |
| `jev` | 直连 TypeSafe `/v1/systemone`，配置 `TYPESAFE_API_KEY`（或 `JEV_API_KEY`）与 `JEV_MODEL`（默认 `jev-latest`）。 |
| `planner` | 使用同一规划模型在无标记截图上独立复核，不依赖外部决策服务。 |

## 单脑 vs 双脑决策基准

原始数据：[`docs/benchmarks/dual-decision.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/dual-decision.json) · [复现方法](/open-skydive/reference/testing/#voice-control-of-a-separate-chromium-browser)。

在隔离 Linux X11 显示器上，用源码版通过原生鼠标驱动控制独立 Chrome 159（DeepSeek Flash + 本机流式 ASR + 合成英文语音，关闭预定位），运行 TodoMVC（`Active → Completed → All`）与 Chrome 设置（`Appearance → Performance → System`）。耗时单位为毫秒，仅统计成功任务（从首个有声包计至第 3 步浏览器状态验收通过，不含语音工作进程启动和人工审批反应时间）：

| 配置 | 完成任务 | 通过验收点击 | 首击 P50 | 任务 P50 | 任务 P95 | 请求数 P50 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 原版双脑（Valen 4B） | 1/6 | 3/18 | 5,078 | 7,377 | — | 21 |
| 原版双脑（同规划模型复核） | 5/6 | 16/18 | 3,057 | 6,280 | 7,172 | 6 |
| 中间版双脑（提前风险判断前） | 6/6 | 18/18 | 3,382.5 | 6,453 | 6,623 | 15 |
| 优化后双脑（Valen 4B） | 10/10 | 30/30 | 2,906.5 | 5,891.5 | 7,314 | 15 |
| 优化后单脑 | 9/10 | 28/30 | 3,230 | 6,002 | 7,864 | 3 |

优化后双脑在 30 次点击中全部复用了提前风险检查（零规划器回退），9/10 次任务在语音结束前完成首击；决策调用 P50 / P95 分别为语音路由 **99 / 172 ms**、目标定位 **228.5 / 266 ms**、风险评估 **225.5 / 315 ms**。在加入验收矛盾重采样一次逻辑后，追加两次双脑检查均通过，合计 **12/12**（任务中位数 **5,989 ms**）。

## 打包版浏览器实测

原始数据：[`docs/benchmarks/native-browser.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/native-browser.json)。

Linux x64 `.deb` 安装包在 Chrome 159 上连续运行 12 次（关闭预定位）。全部 12 次按顺序完成 3 次可信点击，且**每次首击均在话音结束前落点**（负值代表早于最后一个有声包；单位 ms，不含约 4.45 秒冷启动与真人审批时间）：

| 任务与实录 | 首击相对语音结束 | 语音结束到验收完成 | 开口到验收完成 | 单次点击审批 |
| --- | ---: | ---: | ---: | ---: |
| [TodoMVC · 单脑](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-single-tabs.mp4?raw=true) | −1,655 | 1,225 | 5,589 | 29 |
| [TodoMVC · 双脑](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-dual-tabs.mp4?raw=true) | −1,457 | 1,339 | 5,705 | 30 |
| [Chrome 设置 · 单脑](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-single-settings.mp4?raw=true) | −764 | 1,692 | 5,552 | 29 |
| [Chrome 设置 · 双脑](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-dual-settings.mp4?raw=true) | −737 | 1,656 | 5,516 | 32 |

## 滚动定位与流式动作回放

原始数据：[`docs/benchmarks/duplex-streaming.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/duplex-streaming.json) 与 [`docs/benchmarks/streaming-navigation.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/streaming-navigation.json)。

TodoMVC 与 Chrome 设置各 3 次单脑对比（中位数 ms，两版本均完成 18/18 可信点击）：

| 区间 | 基线 `41af203` | 滚动定位优化版 |
| --- | ---: | ---: |
| 首个有声包到首击 | 2,917 | 3,028.5 |
| 语音结束到第二步提案 | 755.5 | 120.5 |
| 语音结束到第二步点击 | 891 | 249 |
| 语音结束到第三步验收完成 | 1,949 | 1,396 |
| 首个有声包到第三步验收完成 | 6,093 | 5,515 |
| 6 次任务总模型请求数 | 26 | 21 |

在本地配对 SSE 与普通 JSON 回放（`npm run benchmark:streaming`，5 对）中，让点击审核与尾包生成重叠使模拟派发耗时从 **379 ms 降至 248 ms**（−131 ms）。Chrome 干扰测试中，边缘时钟跳动不打断规划，列表刷新位移在 **294 ms** 内作废旧计划，弹窗遮挡目标在 **127 ms** 内撤回旧审批并重读画面。

## DeepSeek 截图与本地 OCR 对比

从内存 JPEG 计至通过校验的点击提案（指令 “Click Morning slot”，交替 4 轮，见[复现步骤](/open-skydive/reference/testing/#deepseek-screenshot-and-ocr-comparison)）：

| 输入路径 | 4 次耗时（ms） | 中位数 | 命中目标 |
| --- | --- | ---: | ---: |
| 官方 `deepseek-flash`（直接截图） | 497, 517, 502, 382 | 499.5 ms | 4/4 |
| 官方 `deepseek-flash`（本地 OCR + 文本） | 582, 481, 564, 476 | 522.5 ms | 4/4 |
| `deepseek-v4.1-flash` 文本路径（本地 OCR） | 499, 331, 329, 319 | 330 ms | 4/4 |

## 辅助功能混合规划（单脑视觉） {#macos-accessibility}

在 **v0.6.3** 中，**允许在本地读取控件（辅助功能）**（用于离线 1–48 控件编号与本地工作流）与 **共享可见控件信息（辅助功能）**（按会话单独开启，在支持 AX 的桌面 **单脑** 视觉会话中随遮罩截图附带过滤后的可见 `uiControls`，支持流式规划）严格分离；只读 Windows UIA 与 Linux AT-SPI 采集器已与 macOS AX 一并接入（物理 Windows / Linux 真机验证待实测）。模型共享授权默认关闭，切换共享范围、模型或连接时自动清除，重启后失效，也可通过 `SKYDIVE_AX_TREE=0` 强制禁用。双脑模式不支持 AX。

| 规划路径 | 是否附带 `uiControls` | 流式 + JSON 回退 | 说明 |
| --- | --- | --- | --- |
| Responses（`primary`、非 `textOnly` 的 `alternate`） | 是 | 是 | 复用 `desktop/vision.mjs` 统一提示词与 `requestText` |
| Chat Completions（`chat`） | 是 | 是 | 走 `desktop/chat-vision.mjs` |
| Anthropic（`anthropic`） | 是 | 是 | 走 `desktop/anthropic.mjs` |
| Gemini Vision（`gemini`） | 是 | 是 | 走 `desktop/gemini-vision.mjs` |
| DeepSeek 常规视觉（`deepseek`） | 是 | 是 | 覆盖完整提示词与 `directInstructions`；不含 `landmarks`、`indexDeepSeek` 与 `reviewing` |
| Codex CLI | 否 | 否 | 单次只读规划返回 |
| Valen bbox、本地 OCR（`textOnly`）、双脑、练习画布、语音预定位、MCP | 否 | 不变 | 保持原有协议，零辅助功能读取 |

每个符合条件的规划轮次会截取一张最新遮罩截图，并在独立 Worker 线程执行一次有界（150 ms）辅助功能快照，校验采样前后前台窗口一致并将截图遮罩外扩回投过滤。点击辅助功能目标时会清除预览标注并校验最新像素，在鼠标按下前对指针实际落点执行实时 AX `hitTest`，并在输入后验证出现有效视觉变化（排除右上角时钟刷新等无关重绘）。v0.6.1 安装包对每次 AX 点击均要求手动确认；自 v0.6.2 起，经核验的低风险 AX 点击遵循当前审批档位，敏感操作仍需人工确认。当未授辅助功能权限、Worker 超时或目标不在 `uiControls` 中（如无标签图标或未暴露 AX 树的网页正文）时，自动沿截图坐标路径继续规划。

## 早期 v0.4.0 与 v0.3.0 基线实测

### Linux X11 快速点击（v0.2.0 → v0.4.0）

隔离 1440 × 900 Linux X11 下交替点击相距 1,079 像素的目标（2 次预热 + 12 次正式点击，自审批处理计至目标窗口收到可信点击）：

| 版本 | 命中 | 点击 P50 | 点击 P95 |
| --- | ---: | ---: | ---: |
| [0.2.0](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/before-x11.json) | 12/12 | 352.3 ms | 358.4 ms |
| [0.3.0 DEB 安装包](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/deb-x11.json) | 12/12 | 58.8 ms | 63.1 ms |
| [0.4.0 预览源码](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-after-next.json) | 12/12 | 25.9 ms | 27.5 ms |
| [0.4.0 预览 DEB](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-deb-04.json) | 12/12 | 27.4 ms | 34.6 ms |

### 画面未变时的本地 OCR 缓存复用

在 [`tests/note.jpg`](https://github.com/Valen-Team/open-skydive/blob/main/tests/note.jpg) 上运行 `node tools/benchmark-ocr.mjs`（12 次，[`docs/benchmarks/ocr-next.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/ocr-next.json)）：

| 读取方式 | P50 | P95 |
| --- | ---: | ---: |
| 连续两次 Tesseract 识别 | 279.10 ms | 328.93 ms |
| 首次识别并计算 SHA-256 | 278.68 ms | 326.51 ms |
| 画面与语言完全一致复用（有效期 3.5 秒） | 0.09 ms | 0.16 ms |

### 语音判停、常驻池与画面压缩

- **静音判停阈值：** Fast 模式使用 400 ms（Normal 为 550 ms），在 5 段中文合成语音（[`docs/benchmarks/speech04.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/speech04.json)）中 3 段提前 160 ms 结束且转写一致。
- **常驻识别池：** 静音后在内存保留 Sherpa ONNX 权重最多 45 秒，Debian 版二次开启就绪耗时由 **4,282 ms** 降至 **1 ms 以内**。
- **帧压缩：** Fast 无 OCR 桌面视觉采用 JPEG 质量 78（原 90），3 张 1120 × 820 测试图体积缩减 34%（`391.9 KB → 258.8 KB`，[`docs/benchmarks/frames04.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/frames04.json)）。

完整原始记录见仓库 [`docs/performance.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/performance.md)、[`docs/dual-decision.zh-CN.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/dual-decision.zh-CN.md) 与 [`docs/streaming-planner.zh-CN.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/streaming-planner.zh-CN.md)。
