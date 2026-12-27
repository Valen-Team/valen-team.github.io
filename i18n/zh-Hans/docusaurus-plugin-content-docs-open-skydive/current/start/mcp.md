---
title: "接入 Coding Agent（MCP）"
description: "通过零依赖 stdio MCP 配合 --status、--print-config 与按需开启的本机桥接自动发现，将 Open Skydive 接入 Claude Code、Codex、Cursor 或 OpenCode，实现看屏、免 Key Valen-Decision 定位、桌面标注与审批门控操作。"
---

# 接入 Coding Agent（MCP）

Open Skydive 仓库内置零依赖的 stdio [Model Context Protocol](https://modelcontextprotocol.io/) 服务（`desktop/mcp.mjs`），让 **Claude Code**、**Codex**、**Cursor** 和 **OpenCode** 等 Coding Agent 能够观察屏幕、调用免 API Key 的 **Valen-Decision** 定位任意图标与按钮、对屏幕发起结构化问答、只读核验可见结果、在桌面绘制穿透标注，并经由 Open Skydive 的审批与接管保护执行桌面操作。

如需使用会在写入配置文件前自动自检环境并展示权限边界的 Agent 引导配置说明，请参阅 [`skills/open-skydive/SKILL.md`](https://github.com/Valen-Team/open-skydive/blob/main/skills/open-skydive/SKILL.md)。

## 源码检出与桌面安装包的区别

- **源码检出（`desktop/mcp.mjs`）：** 需要 **Node.js 22.12+**，提供 stdio MCP 服务以及 `--status` 和 `--print-config <claude|codex|cursor|opencode>` 辅助命令；从源码启动桌面应用（`npm start`）同样包含设置页的本机自动发现开关（`bridge.json`）。
- **桌面安装包（v0.6.5+）：** 内置仅桥接模式的 stdio 服务（`--skydive-mcp`），支持在单脑模式下输入 `/mcp` 直接为 Codex 或 Cursor 预览并注册配置，无需克隆源码或单独安装 Node.js。自 **v0.6.6** 起，按需开启的本机 MCP 自动发现默认走当前用户私有的 Unix 域套接字（macOS/Linux）或命名管道（Windows），带会话过期机制且零 TCP 监听端口（仅在显式设置 `SKYDIVE_MCP_PORT` 时启用旧版 localhost HTTP）。v0.6.4 及更早安装包需从源码目录运行 `node /path/to/open-skydive/desktop/mcp.mjs`（`git clone https://github.com/Valen-Team/open-skydive.git`）。

## 检查桥接状态与生成客户端配置

在不截屏、不上传图片、不打印任何令牌或 API 密钥的前提下，检查桥接可用性、桌面共享范围、只标注状态、权限摘要、Valen 服务源与本地 Tesseract OCR 状态：

```sh
node /path/to/open-skydive/desktop/mcp.mjs --status
```

输出对应客户端可直接使用的配置片段或安装命令：

```sh
node /path/to/open-skydive/desktop/mcp.mjs --print-config claude
node /path/to/open-skydive/desktop/mcp.mjs --print-config codex
node /path/to/open-skydive/desktop/mcp.mjs --print-config cursor
node /path/to/open-skydive/desktop/mcp.mjs --print-config opencode
```

## 快速接入与四类权限边界

准备包含 `desktop/mcp.mjs` 的源码检出与 **Node.js 22.12+**。Linux 独立截屏使用 X11 下的 ImageMagick `import` 或 `scrot`；如需 OCR（`include_ocr: true`），安装 Tesseract 及对应语言包即可。

MCP 严格区分以下四类能力与抓屏范围：

1. **观察范围（Observation scope）：**
   - **独立运行模式**（未配置或未连接桌面桥）：看屏工具可截取**整个主屏幕**（`captureScope: "full-screen"`）。若希望强制要求连接桌面桥并禁止独立全屏抓屏，可为 stdio 服务设置 `SKYDIVE_MCP_BRIDGE_ONLY=1`。
   - **桌面桥接模式**：看屏工具**仅截取当前在 Open Skydive 中已共享的桌面区域**（`captureScope: "desktop-shared"`，无论是框选区域还是所选屏幕），绝不扩大范围。一旦配置了桥接，或发现文件过期、权限不安全、无法连接，MCP **拒绝静默回退**为独立全屏抓屏。
   - **外部传入图片**：传入 `image_path` 或 `image_url` 时跳过桌面截屏（`captureScope: "supplied-image"`）。
2. **远端视觉核验（`skydive_locate`、`skydive_decide`、`skydive_verify`）：** 将观察到或传入的图片与提示词发往 `VALEN_API_URL`（默认托管服务）。纯文本判断只需传 `text` 并省略图片与截屏（需要附带屏幕时传 `include_screen: true`）。传 `include_ocr: true` 时在本机运行 Tesseract，`skydive_verify` 最多附带 80 个文字框的文本与坐标发往 Valen，并将完整 OCR 结果返回给 MCP 客户端。涉及敏感画面请将 `VALEN_API_URL` 指向本地部署服务。
3. **穿透屏幕标注（`skydive_annotate`、带 `annotate: true` 的 `skydive_locate`）：** 在叠加层绘制可视标记，不触发点击或打字，也不扩大共享范围（独立模式下为 dry-run 演练校验）。
4. **受控桌面执行（`skydive_act`）：** 默认以 **`live: false`（dry-run）** 运行。真实执行需传 `live: true` 并连接活跃的桌面桥，且严格遵守桌面端 **只标注，不操作** 模式、动作审批门控与指针接管保护。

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

配置完成后，在同一项目目录运行 `opencode mcp list`，确认 `open-skydive` 状态为 `connected`（若 OpenCode 2 首次运行提示 `No MCP servers configured`，稍等片刻再次执行即可）。

## 7 个 MCP 工具

| 工具 | 功能说明 |
| --- | --- |
| `skydive_observe` | 桥接时截取已共享区域（`desktop-shared`），独立时截取主屏（`full-screen`），或读取 `image_path` / `image_url`（`supplied-image`），返回 MCP 图片块、可选本机离线 Tesseract OCR 文字框（`include_ocr: true`）与按需开启的确认式 OCR 帧增量（`frame_delta: true`、`base_frame_ids`）。 |
| `skydive_locate` | 调用 **Valen-Decision** `bbox` 按自然语言描述定位图标、按钮或控件，返回 `0..1000` 归一化坐标 `(x, y, width, height)` 与置信度；连接桌面桥且传 `annotate: true` 时在屏幕上实时画圈。 |
| `skydive_decide` | 通过 **Valen-Decision** 单次前向对当前画面或文本回答 1–8 个类型化问题（`predicate`、`choice`、`score`、`bbox`）。 |
| `skydive_annotate` | 绘制穿透屏幕标注（`mark`、`arrow`、`draw`、`clear`），不触发点击也不扩大屏幕共享范围。独立模式下为演练校验，连接桌面桥后在真实屏幕绘制。 |
| `skydive_act` | 校验桌面动作（`click`、`doubleClick`、`rightClick`、`move`、`drag`、`scroll`、`type`、`key`、`wait`）或中英文自然语言本地指令（`command`）。默认 **dry-run**；传 `live: true` 并连接桌面桥时，经由 Open Skydive 只标注检查、审批门控与指针接管保护执行。 |
| `skydive_verify` | 只读检查屏幕可见结果，不触发任何桌面操作，返回 `verified`、`failed` 或 `uncertain` 及简短说明。必填 `expected` 与可选 `context` 各限 2,000 个 Unicode 码点，超长输入会在截屏、OCR 或请求 Valen 前直接拒绝。 |
| `skydive_stop` | 取消进行中的 MCP 请求；连接桌面桥时同时停止当前桌面任务并清空屏幕标注。 |

### 安全连通性自测（测试图 + dry-run）

在授予真实桌面权限前，可先在不抓屏、不发系统输入的前提下验证 MCP 链路：

1. 运行 `node /path/to/open-skydive/desktop/mcp.mjs --status`，核对 `bridge`、`permissions` 与 `tesseract` 字段。
2. 调用 `skydive_observe` 并传入 `{"image_path": "/path/to/open-skydive/tests/note.jpg"}`（或小型 base64 PNG `image_url`），验证静态图片读取（`captureScope: "supplied-image"`）。
3. 以 dry-run 模式调用 `skydive_act`：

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

如需让 MCP 仅观察已共享区域、在桌面绘制实时标注或通过运行中的 Open Skydive 执行受控操作（完整保留 **只标注，不操作**、点击审批、指针接管和双击 `Esc` 退出），可选择**按需开启本机自动发现**或**显式环境变量**。

### 方式 A：按需开启本机自动发现（v0.6.2+，默认关闭）

*（已发布的 **v0.6.0–v0.6.1** 安装包不含自动发现开关，请使用下方方式 B。）*

1. 在 Open Skydive 桌面应用中打开 **设置 → 语音与操作选项**，开启 **允许本机 MCP 自动发现**（默认关闭）。
2. Open Skydive 会在 `127.0.0.1` 随机空闲端口启动回环桥并生成全新的 32 字节随机 Bearer 令牌，随后将 `{ pid, port, token, startedAt }` 原子写入当前用户私有目录下的 `bridge.json`（POSIX 为 `0700` 目录 / `0600` 文件，Windows 校验当前用户私有 NTFS ACL，拒绝符号链接）：
   - **macOS：** `~/Library/Application Support/open-skydive/mcp/bridge.json`
   - **Linux：** `${XDG_CONFIG_HOME:-~/.config}/open-skydive/mcp/bridge.json`
   - **Windows：** `%LOCALAPPDATA%\open-skydive\mcp\bridge.json`
3. `desktop/mcp.mjs` 在每次桥接调用时动态读取 `bridge.json`，因此在同一 Coding Agent 会话中开启自动发现、重启 Open Skydive 或开关切换都无需重启 MCP 客户端。
4. **信任边界与即时吊销：** 开启期间，**同一操作系统用户账号**下的其他本地进程可读取 `bridge.json`。关闭开关、隐藏到系统托盘或退出 Open Skydive 会立即吊销令牌、中断进行中的桥接请求、停止监听并仅清理属于该实例的 `bridge.json`。若当前文件系统无法验证私有权限，Open Skydive 会拒绝写入 `bridge.json` 并提示改用方式 B。

在桌面应用中选择 **试试桌面标注** 或 **控制电脑** 并选定显示器或框选工作区（开启 MCP 自动发现本身不会启动屏幕共享，也不会扩大选区）。仅绘制标注请保持 **只标注，不操作** 开启；执行点击文字标签命令时请开启 **本地文字定位**（OCR）并关闭 **只标注，不操作**。命令始终走本地解析器，接管后发送新指令即可继续。

### 方式 B：显式环境变量（最高优先级）

如果不希望写入发现文件（或使用 v0.6.0–v0.6.1 安装包），可在启动桌面应用前设置显式本机回环端口与随机 Bearer 令牌：

```sh
export SKYDIVE_MCP_PORT=8766
export SKYDIVE_MCP_TOKEN="$(openssl rand -hex 32)"
npm start
```

将相同的 `SKYDIVE_MCP_PORT` 和 `SKYDIVE_MCP_TOKEN` 传入 MCP 服务进程。显式环境变量在桌面端和 `desktop/mcp.mjs` 中始终优先于 `bridge.json`。桥接服务严格绑定 `127.0.0.1` 且每次请求均校验 `Authorization: Bearer <token>`。

## 环境变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `VALEN_API_URL` | `https://api.valen-team.workers.dev` | Valen-Decision 服务地址（免费托管 API、鉴权 API 或本地 ONNX / GGUF / vLLM / SGLang）。 |
| `VALEN_MODEL` | `valen-2b` | 默认 Valen-Decision 模型 ID（`valen-0.8b`、`valen-2b`、`valen-4b` 或本地模型）。 |
| `VALEN_API_KEY` | *（无）* | 使用需要鉴权的 Valen 端点时的 Bearer Token。 |
| `SKYDIVE_OCR_LANG` | `eng` | 默认 Tesseract OCR 语言代码（如 `eng+chi_sim`）。 |
| `SKYDIVE_MCP_PORT` | *（关闭）* | 显式指定 Open Skydive 本机桌面桥接端口（`127.0.0.1`），优先于 `bridge.json`。 |
| `SKYDIVE_MCP_TOKEN` | *（关闭）* | 显式指定桌面桥接共享 Bearer 密钥，优先于 `bridge.json`。 |
| `SKYDIVE_MCP_DIR` | *（系统用户私有目录）* | 自定义 `bridge.json` 私有目录（已存在的目录必须具备私有权限）。 |
| `SKYDIVE_MCP_BRIDGE_ONLY` | *（未设置）* | 设为 `1` 时从首次调用起强制要求桌面桥接，禁止独立全屏截屏。 |

参考源码文档：[`docs/mcp.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/mcp.md) · [`skills/open-skydive/SKILL.md`](https://github.com/Valen-Team/open-skydive/blob/main/skills/open-skydive/SKILL.md)。
