---
title: "接入 Coding Agent（MCP）"
description: "通过零依赖 stdio MCP 将 Open Skydive 接入 Claude Code、Codex、Cursor 或 OpenCode，实现看屏、免 Key Valen-Decision 定位、桌面标注与审批门控操作。"
---

# 接入 Coding Agent（MCP）

Open Skydive 仓库内置零依赖的 stdio [Model Context Protocol](https://modelcontextprotocol.io/) 服务（`desktop/mcp.mjs`），让 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode** 等 Coding Agent 能够观察屏幕、调用免 API Key 的 **Valen-Decision** 定位任意图标与按钮、对屏幕发起结构化问答、在桌面绘制穿透标注，并经由 Open Skydive 的审批与接管保护执行桌面操作。

## 快速接入（独立运行，零 API Key）

需要包含 `desktop/mcp.mjs` 的源码检出与 **Node.js 22.12+**。**v0.6.0 及之后版本**的桌面应用已内置可选回环桥；独立 MCP 服务直接从源码目录运行（`git clone https://github.com/Valen-Team/open-skydive.git`）。Linux 独立截屏使用 X11 下的 ImageMagick `import` 或 `scrot`；如需 OCR（`include_ocr: true`），安装 Tesseract 及对应语言包即可。

**隐私与共享范围：** 独立截屏可读取整个主屏并将图像返回给已连接的 MCP 客户端；`skydive_locate` 与带图 `skydive_decide` 会将图像和问题发往配置的 Valen 端点（默认托管服务）。纯文本判断只需传 `text` 并省略图片与截屏（需要附带屏幕时传 `include_screen: true`）。涉及敏感内容请将 `VALEN_API_URL` 指向本地部署服务。

**结果核验说明：** `skydive_verify` 会将当前屏幕截图、`expected` 与可选 `context` 发往配置的 Valen 端点；若传入 `image_path` 或 base64 `image_url`，则跳过桌面截屏改发指定图片。传 `include_ocr: true` 时在本机运行 Tesseract，最多将 80 个文字框的文本与坐标一并发往 Valen，并将完整 OCR 结果返回给 MCP 客户端。将 `VALEN_API_URL` 指向本地服务即可避免向托管端点发送核验请求。

### Claude Code

```sh
claude mcp add open-skydive -- node /path/to/open-skydive/desktop/mcp.mjs
```

### Codex（`~/.codex/config.toml`）

```toml
[mcp_servers.open-skydive]
command = "node"
args = ["/path/to/open-skydive/desktop/mcp.mjs"]
```

### Cursor（`.cursor/mcp.json`）

```json
{
  "mcpServers": {
    "open-skydive": {
      "command": "node",
      "args": ["/path/to/open-skydive/desktop/mcp.mjs"]
    }
  }
}
```

### OpenCode

选择配置方式前先运行 `opencode --version` 确认版本：

- **OpenCode 2** 默认把 MCP 服务写入当前项目配置；如需全局启用，在 `--` 前加上 `--global`。
- **OpenCode 1.19.6** 默认写入用户全局配置；如仅限单个项目使用，请采用下方手动配置。

在目标项目目录下运行以下命令（将 `/path/to/open-skydive` 替换为源码仓库的绝对路径）：

```sh
opencode mcp add open-skydive -- node /path/to/open-skydive/desktop/mcp.mjs
```

如需手动配置单项目作用域，将以下内容合并到项目的 `opencode.json` 或 `opencode.jsonc`：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "open-skydive": {
        "type": "local",
        "command": ["node", "/path/to/open-skydive/desktop/mcp.mjs"]
      }
    }
  }
}
```

配置完成后，在同一项目目录验证连接状态：

```sh
opencode mcp list
```

确认输出中 `open-skydive` 状态为 `connected`。如果 OpenCode 2 首次运行提示 `No MCP servers configured`，稍等片刻再次执行即可。

## 7 个 MCP 工具

| 工具 | 功能说明 |
| --- | --- |
| `skydive_observe` | 截取主屏（或读取 `image_path` / `image_url`），返回 MCP 图片块与可选本地 Tesseract OCR 文字框（`include_ocr: true`）。 |
| `skydive_locate` | 调用 **Valen-Decision** `bbox` 按自然语言描述定位图标、按钮或控件，返回 `0..1000` 归一化坐标 `(x, y, width, height)` 与置信度；连接桌面桥且传 `annotate: true` 时在屏幕上实时画圈。 |
| `skydive_decide` | 通过 **Valen-Decision** 单次前向回答 1–8 个类型化问题（`predicate`、`choice`、`score`、`bbox`）。 |
| `skydive_annotate` | 绘制穿透屏幕标注（`mark`、`arrow`、`draw`、`clear`），不触发点击。独立模式下为演练校验，连接桌面桥后在真实屏幕绘制。 |
| `skydive_act` | 校验桌面动作（`click`、`doubleClick`、`rightClick`、`move`、`drag`、`scroll`、`type`、`key`、`wait`）或中英文自然语言本地指令（`command`）。默认 **dry-run**；传 `live: true` 并连接桌面桥时，经由 Open Skydive 审批门控与指针接管保护执行。 |
| `skydive_verify` | 只读检查屏幕可见结果，不触发任何桌面操作，返回 `verified`、`failed` 或 `uncertain` 及简短说明。必填 `expected` 与可选 `context` 各限 2,000 个 Unicode 码点，超长输入会在截屏、OCR 或请求 Valen 前直接拒绝。 |
| `skydive_stop` | 取消进行中的 MCP 请求；连接桌面桥时同时停止当前桌面任务并清空屏幕标注。 |

### 以 dry-run 模式试用 `skydive_act`

在未开启桌面桥接时，可在 MCP 客户端向 `skydive_act` 传入以下参数：

```json
{"command":"scroll down","live":false}
```

服务会在 `result.content[0].text` 中返回解析后的动作计划，不会向桌面发送任何真实输入：

```json
{
  "mode": "dry-run",
  "actions": [
    {
      "name": "scroll",
      "dy": 380
    }
  ],
  "descriptions": [
    "向下滚动"
  ],
  "note": "Pass live: true with an active Open Skydive desktop bridge to execute with approval and pointer takeover."
}
```

## 桌面实时桥接（屏幕标注与审批执行）

如需让 MCP 直接在桌面绘制标注或通过运行中的 Open Skydive 执行受控操作（完整保留 **只标注不操作**、点击审批、移动鼠标接管和双击 `Esc` 退出），启动桌面应用前设置本机回环端口和随机 Bearer 令牌：

```sh
export SKYDIVE_MCP_PORT=8766
export SKYDIVE_MCP_TOKEN="$(openssl rand -hex 32)"
npm start
```

在桌面应用中选择 **标注桌面** 或 **控制电脑** 并框选工作区。仅绘制标注请保持 **只标注，不操作** 开启；执行点击文字标签命令时请开启 **本地文字定位（OCR）** 并关闭 **只标注，不操作**。命令始终走本地解析器，接管后发送新指令即可继续。

将相同的 `SKYDIVE_MCP_PORT` 和 `SKYDIVE_MCP_TOKEN` 传入 MCP 服务进程。桥接服务仅监听 `127.0.0.1` 且每次请求均校验 `Authorization: Bearer <token>`。

## 环境变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `VALEN_API_URL` | `https://api.valen-team.workers.dev` | Valen-Decision 服务地址（免费托管 API、鉴权 API 或本地 ONNX / GGUF / vLLM / SGLang）。 |
| `VALEN_MODEL` | `valen-2b` | 默认 Valen-Decision 模型 ID（`valen-0.8b`、`valen-2b`、`valen-4b` 或本地模型）。 |
| `VALEN_API_KEY` | *（无）* | 使用需要鉴权的 Valen 端点时的 Bearer Token。 |
| `SKYDIVE_OCR_LANG` | `eng` | 默认 Tesseract OCR 语言代码（如 `eng+chi_sim`）。 |
| `SKYDIVE_MCP_PORT` | *（关闭）* | Open Skydive 本机桌面桥接端口（`127.0.0.1`）。 |
| `SKYDIVE_MCP_TOKEN` | *（关闭）* | 桌面桥接共享 Bearer 密钥。 |

参考源码文档：[`docs/mcp.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/mcp.md)。
