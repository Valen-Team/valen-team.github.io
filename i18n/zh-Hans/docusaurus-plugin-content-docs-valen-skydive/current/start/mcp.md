---
title: "接入 Coding Agent（MCP）"
description: "从源码配置独立 MCP 服务，检查截屏权限，使用裁剪图片和本机 OCR。"
---

# 接入 Coding Agent（MCP）

**从源码运行独立 MCP 服务。** 当前桌面应用没有内置 MCP 桥。

**独立服务可能截取整个屏幕。** 桌面应用的选区和隐私设置无法限制独立服务。只想分享局部时，请先裁剪图片，通过 `image_path` 指定本地文件，或用 `image_url` 传入 Base64 图片数据（data URL）。调用 `skydive_observe` 时，客户端会收到这张图片和可选的本机 OCR 结果。

## 检查权限并生成客户端配置

准备 **Node.js 22.12+** 和 [Valen Skydive 源码](https://github.com/Valen-Team/valen-skydive)。将下文的 `/path/to/valen-skydive` 替换为源码目录的绝对路径。先查看状态，这一步不会截屏、上传图片或打印密钥。

```sh
node /path/to/valen-skydive/desktop/mcp.mjs --status
```

- 默认情况下，`bridge.source` 为 `none`，`bridge.online` 为 `false`，这是正常状态。`permissions.observe` 为 `standalone-full-screen` 表示工具可以截取整个屏幕。
- 如需禁止独立截屏，请在客户端启动 MCP 服务时为该进程设置 `SKYDIVE_MCP_BRIDGE_ONLY=1`，并在相同环境下运行 `--status`。没有外部桥时，`permissions.observe` 应为 `blocked-bridge-unavailable`。此时仍可用 `skydive_observe` 读取指定图片。

选择对应客户端的命令预览配置。生成的配置默认允许独立截屏，不会自动带上上述环境变量。也可参考 [Agent 配置指南](https://github.com/Valen-Team/valen-skydive/blob/main/skills/valen-skydive/SKILL.md)。

```sh
node /path/to/valen-skydive/desktop/mcp.mjs --print-config claude
node /path/to/valen-skydive/desktop/mcp.mjs --print-config codex
node /path/to/valen-skydive/desktop/mcp.mjs --print-config cursor
node /path/to/valen-skydive/desktop/mcp.mjs --print-config opencode
```

Linux 独立截屏需要 X11 和 ImageMagick 的 `import` 或 `scrot`。本机 OCR 需要安装 Tesseract 和对应的语言包。

### Claude Code

```sh
claude mcp add valen-skydive -- node /path/to/valen-skydive/desktop/mcp.mjs
```

### Codex（`~/.codex/config.toml`）

```toml
[mcp_servers.valen-skydive]
command = "node"
args = ["/path/to/valen-skydive/desktop/mcp.mjs"]
```

### Cursor（`.cursor/mcp.json`）

```json
{
  "mcpServers": {
    "valen-skydive": {
      "command": "node",
      "args": ["/path/to/valen-skydive/desktop/mcp.mjs"]
    }
  }
}
```

### OpenCode

选择配置方式前先运行 `opencode --version` 确认版本：

- **OpenCode 2** 默认把 MCP 服务写入当前项目配置；如需全局启用，在 `--` 前加上 `--global`。
- **OpenCode 1.19.6** 默认写入用户全局配置；如仅限单个项目使用，请采用下方手动配置。

在目标项目目录下运行以下命令（将 `/path/to/valen-skydive` 替换为源码仓库的绝对路径）：

```sh
opencode mcp add valen-skydive -- node /path/to/valen-skydive/desktop/mcp.mjs
```

如需手动配置单项目作用域，将以下内容合并到项目的 `opencode.json` 或 `opencode.jsonc`：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "valen-skydive": {
        "type": "local",
        "command": ["node", "/path/to/valen-skydive/desktop/mcp.mjs"]
      }
    }
  }
}
```

配置完成后，在同一项目目录运行 `opencode mcp list`，确认 `valen-skydive` 状态为 `connected`（若 OpenCode 2 首次运行提示 `No MCP servers configured`，稍等片刻再次执行即可）。

## 7 个 MCP 工具

`skydive_locate`、`skydive_decide` 和 `skydive_verify` 会将提示词和使用的图片发往 `VALEN_API_URL`，默认使用托管服务。即使传入裁剪图片或禁止独立截屏，这些工具仍会发送输入内容。处理敏感内容前，请先配置本地服务。

| 工具 | 独立模式下的行为 |
| --- | --- |
| `skydive_observe` | 读取指定图片（`supplied-image`），未指定时请求整屏截图（`full-screen`）。可用 `include_ocr: true` 开启本机 OCR。独立截屏还可启用 OCR 帧增量（`frame_delta: true`、`base_frame_ids`）。 |
| `skydive_locate` | 根据描述定位控件，返回归一化坐标与置信度。`annotate: true` 可返回标注参数，屏幕上不会显示标记。 |
| `skydive_decide` | 根据图片或文本回答 1 至 8 个问题。纯文本请求请传入 `text`，省略图片参数和 `include_screen`。 |
| `skydive_verify` | 核验预期结果，返回 `verified`、`failed` 或 `uncertain`。开启 OCR 时还会向服务发送最多 80 个文字框的内容和坐标。 |
| `skydive_annotate` | 预演标注，不在屏幕上绘制。 |
| `skydive_act` | 默认预演操作（`live: false`）。按文字定位的指令在预演时也可能截屏做 OCR。没有桌面桥时，`live: true` 会报错。 |
| `skydive_stop` | 取消进行中的 MCP 请求。 |

### 用测试图片验证连接

1. 让客户端调用 `skydive_observe`，传入 `{"image_path": "/path/to/valen-skydive/tests/note.jpg"}`。确认返回的 `captureScope` 是 `supplied-image`。
2. 调用 `skydive_act`，传入 `{"command":"scroll down","live":false}`。确认返回 `"mode": "dry-run"`，桌面不会滚动。

## 环境变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `VALEN_API_URL` | `https://api.valen-team.workers.dev` | Valen-Decision 服务地址（免费托管 API、鉴权 API 或本地 ONNX / GGUF / vLLM / SGLang）。 |
| `VALEN_MODEL` | `valen-2b` | 默认 Valen-Decision 模型 ID（`valen-0.8b`、`valen-2b`、`valen-4b` 或本地模型）。 |
| `VALEN_API_KEY` | *（无）* | 使用需要鉴权的 Valen 端点时的 Bearer Token。 |
| `SKYDIVE_OCR_LANG` | `eng` | 默认 Tesseract OCR 语言代码（如 `eng+chi_sim`）。 |
| `SKYDIVE_MCP_BRIDGE_ONLY` | *（未设置）* | 设为 `1` 可禁止独立截屏。此设置不会启动桌面桥。 |
| `SKYDIVE_MCP_PORT`、`SKYDIVE_MCP_TOKEN` | *（未设置）* | 仅供独立服务连接另行运行的兼容本地桥（`127.0.0.1`）。设置这两个变量无法在桌面应用中启用桥接。 |
