---
title: "模型、隐私与源码构建"
description: "接入 Gemini Live、DeepSeek 或 OpenAI 兼容服务，了解各模式的数据发送范围，并从源码运行和构建安装包。"
---

# 模型、隐私与源码构建

## 连接模型

1. 在桌面版点击 **连接模型**。选择 **Gemini Live** 或 **DeepSeek 视觉** 时只需填写对应 API Key；也可接入 OpenAI 或兼容接口并填写模型 ID 与基础地址。
2. 连接默认仅在本次运行期间有效。若系统支持加密存储，可勾选「使用系统加密存储」后点「应用连接」持久化保存；macOS 下次启动可点「解锁已保存的连接」。如不希望访问钥匙串，取消勾选即可。应用临时连接会清除此前已保存的连接。
3. 在「输入方式」中切换模型并核对服务地址与发送范围。文字请求失败时，应用不会自动回退到截图模型。

## 各模式发送给服务商的数据

| 模式 | 发送给服务商的数据 |
| --- | --- |
| 本地指令 | 无模型请求。语音识别与可选 OCR 均在本机运行。 |
| Valen-Decision（`valen-2b`，默认免费免密） | 向 `https://api.valen-team.workers.dev`（或自定义 `VALEN_API_URL`）发送截图与当前指令，单次前向完成 `bbox` 图标定位、动作选择与风险评估。默认免费接口无需 API Key，高危点击始终需要确认。 |
| Gemini Live（实验） | 向 Google 发送任务信息与画面。开启麦克风后在本机检测讲话，发送语音及前后短暂环境声。桌面单击必须确认，可开启本地 OCR 复核。 |
| DeepSeek 视觉（`deepseek-flash`） | 向 DeepSeek 发送画面、指令和近期动作，语音在本机转写。 |
| DeepSeek Flash（`deepseek-v4.1-flash`） | 发送指令、近期记录与本地 OCR 提取的文字及坐标（或画布控件与文字）。桌面操作需安装 Tesseract。 |
| 其他模型 ID（Responses） | 发送指令、近期记录与每次决策时的截图。 |
| OpenAI Realtime | 发送指令，开启麦克风后持续传输音频（含静音）；仅在检测到讲话或任务执行中采样画面，等待确认时暂停采样。直连 OpenAI，在线端点尚待实测。 |

OCR 文本可能包含敏感内容，请选用可信服务并先用测试数据验证。Linux X11 输入文字时会临时使用剪贴板并尽量恢复原纯文本内容。

展开任务摘要可查看耗时、动作数与服务商上报的 token 用量。[任务报告](https://github.com/Valen-Team/open-skydive/blob/main/src/activity.mjs)仅驻留内存，与近期对话分开。「重置记忆」清空近期对话；「清除连接」移除已保存连接并恢复启动环境配置。

## 接入 Coding Agent（MCP 服务）

Open Skydive 内置零依赖的 stdio MCP 服务（`desktop/mcp.mjs`），让 **Claude Code**、**Codex** 与 **Cursor** 直接看屏、调用免 Key 的 Valen-Decision 定位图标与按钮、在桌面上实时画圈，并经审批门控执行操作：

```sh
claude mcp add open-skydive -- node /path/to/open-skydive/desktop/mcp.mjs
```

6 个 MCP 工具与本机回环桥接配置（`SKYDIVE_MCP_PORT` / `SKYDIVE_MCP_TOKEN`）见 [`docs/mcp.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/mcp.md)。

## 从源码运行

需要图形桌面、Node.js 22.12+ 与 npm（保留可选平台依赖）：

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci
npx install-electron
npm start
```

常用脚本：

- `npm run demo`：启动浏览器练习画布
- `npm run build:demo`：构建单文件离线 HTML
- `npm run voice:install`：安装本地语音包
- 启动环境变量说明见 [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example)，请勿将密钥提交进仓库或分发包。

单元测试、UI 测试与 X11 隔离测试见[测试与实录复现](/zh-Hans/open-skydive/reference/testing/)。

## 构建安装包

[安装包构建脚本](https://github.com/Valen-Team/open-skydive/blob/main/tools/build-installers.mjs)需要目标平台标识以及与 [`package.json`](https://github.com/Valen-Team/open-skydive/blob/main/package.json) 匹配的 Electron 官方 ZIP，校验锁定哈希后在 `out/` 生成安装包与 `.sha256` 文件。

| 构建环境 | 命令 |
| --- | --- |
| macOS（`codesign`、`pkgbuild`、`hdiutil`） | `npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip` |
| Linux（`unzip`、NSIS `makensis`） | `npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip` |
| Linux x64（`unzip`、`dpkg-deb`） | `npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip` |
| Linux x64 便携包 | `npm run package:linux` |

跨平台构建需通过 `SKYDIVE_NATIVE_MODULES` 指定对应平台的 Koffi 与 Sherpa ONNX 依赖目录；在 ZIP 参数后加 `--check` 可仅校验输入不打包。完整说明见[安装包与系统权限](/zh-Hans/open-skydive/start/packaging/)。

[会话控制器](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs)会拒绝过期确认，并将单次模型任务限制在 12 轮规划与 36 个动作以内；[动作协议](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs)在派发前校验模型输出。
