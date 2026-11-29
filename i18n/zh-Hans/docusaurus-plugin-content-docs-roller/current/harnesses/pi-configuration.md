---
title: "Pi Agent Harness 指南"
description: "拉取或构建 Pi Agent 镜像，接入支持流式响应和工具调用的 Chat Completions 服务，先跑通一个 task，再按需设置步数、上下文、图片输入和 Thinking。"
mdx:
  format: mdx
---

# Pi Agent Harness 指南

Pi Agent Harness 通过 Pi Coding Agent 执行需要运行命令、读写文件或查看图片的 task，连接支持流式响应和工具调用的 OpenAI Chat Completions 服务。

Roller 当前固定使用官方 [Pi Coding Agent SDK](https://pi.dev/docs/latest/sdk) 1.6.1。Task 字段见 [Task 格式参考](/roller/tasks/task-format/)，通用产物见 [轨迹产出文件指南](/roller/traces/trajectory-outputs/)。

## 适用场景

Pi Agent Harness 适合以下场景：

- 使用支持流式响应和工具调用的 OpenAI Chat Completions 服务。
- 让 Agent 运行命令、搜索内容和读写文件。
- 使用具备视觉能力的模型查看本地图片。
- 运行单轮、多轮、Task Agent 或 User Simulator task。

当前不支持在 task 消息中直接放入图片或视频，也不启用账号登录、其他 Pi 服务协议、自定义插件和自动压缩。

## 准备条件

- 已安装 Roller，Docker daemon 可用。
- 支持流式响应和工具调用的 OpenAI Chat Completions 服务，以及它的 API 地址、API Key 和模型 ID。

<Steps>

## 准备镜像

拉取预构建镜像，并标记为 Roller 默认使用的名称：

```bash
docker pull ghcr.io/valen-team/roller-pi:1.6.1
docker tag ghcr.io/valen-team/roller-pi:1.6.1 roller-pi:1.6.1
```

预构建镜像的平台为 `linux/amd64`。镜像包含 Node.js、Pi SDK 和运行工具。宿主机无需另外安装这些依赖。

<details>
<summary>自行构建镜像</summary>

在 Roller 仓库根目录执行：

```bash
docker build -t roller-pi:1.6.1 docker/pi
```

默认基础镜像为 `node:22.22.0-bookworm-slim`。如需更换基础镜像、npm 下载源或 Debian 软件源，请参见 [Docker 构建与镜像源](/roller/start/docker-builds/)。

</details>

## 配置模型 API

Pi Harness 读取以下三项配置：

| 配置项 | 默认读取 | CLI 覆盖 |
| --- | --- | --- |
| API 地址 | `OPENAI_BASE_URL`，未设置时使用 `https://api.openai.com/v1` | `--pi-api-base`，单一 Harness 运行也可用 `--api-base` |
| API Key | `OPENAI_API_KEY` | `--pi-api-key-env`，单一 Harness 运行也可用 `--api-key-env` |
| 模型 ID | task 的 `model` 或 `--model` | 原样发送给服务 |

`--pi-api-key-env` 和 `--api-key-env` 的值是宿主机环境变量名，不是 Key 本身。Key 仅在执行时读取，不写入公开配置。将 Key 保存在宿主机变量中：

```bash
export ROLLER_PI_KEY='...'
```

## 运行一个 task

将上面的 `...`、以下命令中的 API 地址和 `model-id` 替换为模型服务提供的实际值。该命令仅执行一个 task，以便在大规模运行前确认配置是否正确：

```bash
roller collect \
  --harness pi \
  --tasks examples/tasks/tasks.jsonl \
  --model model-id \
  --api-base https://api.example.com/v1 \
  --api-key-env ROLLER_PI_KEY \
  --docker-image roller-pi:1.6.1 \
  --limit 1 \
  --output runs \
  --run-name pi-demo
```

命令结束后依次检查：

1. run 目录的 `info.json` 中 `state` 为 `finished`。
2. sample 的 `info.json` 中 `status` 为 `ok`。
3. sample 中存在 `trace.jsonl`、`trace_ACTF.json` 和 `trace_SFT.json`。
4. task 要求生成文件时，`results/` 中存在对应文件。

</Steps>

## Pi 专属参数 {#pi-cli-flags}

下表仅列出 Pi 专属运行参数。API 地址和 Key 的配置方式见[配置模型 API](#配置模型-api)。所有 Harness 共用的参数见 [CLI 参数参考](/roller/start/cli-reference/)。

| 参数 | 默认值与行为 |
| --- | --- |
| `--pi-image` | 优先于 `--docker-image`。两者均未设置时使用 `ROLLER_PI_IMAGE`，该变量也未设置时使用 `roller-pi:1.6.1` |
| `--pi-max-steps` | 每条用户消息最多 12 次模型请求，同时受 task 和轮次超时的限制 |
| `--pi-context-length` | 默认 128000，至少 1024。按实际模型服务设置 |
| `--pi-output-tokens` | 默认 8192，必须为正且小于上下文窗口。以 `max_tokens` 发送 |
| `--pi-input-modalities` | 默认 `text,image`，纯文本模型使用 `text`。声明模型接受的输入类型，不会让模型服务获得视觉能力。写入 run lock，resume 时检查一致性 |
| `--thinking` / `runtime.thinking` | `off/minimal/low/medium/high/xhigh/max`。默认 `off`，`none` 为别名 |
| `--wire-trace` | 各模式均记录原生请求。`full` 额外采集 HTTP 请求，要求显式 API 地址和 `--network host` |
| `--no-keep-thinking` | 仅移除 ACTF/SFT 中的 reasoning，原始事件与续聊历史保持完整 |

Thinking 通过 `reasoning_effort` 发送，`off` 映射为 `none`，其他级别保持同名。服务须支持所选的值。此接口不自动转换为各厂商独有的 thinking 协议。

Pi 作为 Task Agent 或 User Simulator 时均使用这些参数。修改镜像、API 地址或执行上限后，建议使用新的 `--run-name`，以免与原有运行配置冲突。

## 多模态输入

Pi 启用 `read`、`bash`、`edit`、`write`、`grep`、`find` 和 `ls` 七个原生工具。具备视觉能力的模型和 OpenAI-compatible 服务可通过 `read` 打开本地图片。图片结果保留在原始轨迹、ACTF 和多模态 SFT 中。

图片通过 `files.inputs` 进入工作区。Task 的 `messages[].content` 当前只支持字符串，不能直接写入图片内容块。如需随首条用户消息发送输入图片，请在 [`files.attach_images`](/roller/tasks/task-format/) 中列出。该字段要求 `--pi-input-modalities text,image`（默认值）。纯文本模型仍可处理文本和普通文件，但不能完成需要理解图片内容的任务。视频、其他 Pi 服务协议和自定义扩展或插件暂不支持。

## Session 与轨迹

### Session 与工作区

每个 Agent 或 Simulator 均在独立容器中运行。输入文件只读，Context 文件复制到 task 声明的位置，输出文件在结束后回收至 sample 的 `results/`。

同一参与者的多轮消息复用同一个 Pi session，因此对话历史和工作区文件仍可使用。Pi 的每次 Bash 调用都会启动新的 Shell，`export` 和 `cd` 不会自动延续到下一次调用。需要保留的信息应写入文件，或在同一条 Bash 命令中完成相关操作。

采集时不会启用自动压缩、远程模型更新或自定义插件。Context 和 skill 文件仍可按路径读取。

### 轨迹文件

一次运行生成三类主要轨迹文件：

| 文件 | 用途 |
| --- | --- |
| `trace.jsonl` | 保存 Pi 原生事件和实际模型请求，主要用于排错 |
| `trace_ACTF.json` | 将对话、reasoning、工具调用和结果整理成统一结构 |
| `trace_SFT.json` | 将成功轨迹整理成训练数据格式 |

空回复、截断、API 错误、超过步数上限或未配对的工具调用不会被标记为成功。超时后停止容器，并尽量回收已生成的轨迹和结果文件。

## 常见问题

<Symptoms>

| 现象 | 原因 | 处理方法 |
| --- | --- | --- |
| 轨迹未被判定为成功 | 空回复、截断、API 错误、超出步数上限或未配对的工具调用均判定为失败 | 检查 `trace.jsonl` 定位原因 |
| 轨迹文件没有生成 | 回复被截断或工具调用未完成 | 先查看 sample 的 `info.json` 和 `trace.jsonl`，再适当增大 `--pi-max-steps` 或 `--timeout` 后重新运行 |
| Bash 状态丢失 | Pi 的每次 Bash 调用都会启动独立的 Shell，`export`/`cd` 不跨调用生效 | 需要保留的状态写入文件，或在同一条命令内完成 |
| 长任务超出上下文窗口 | 自动压缩已关闭 | 按实际模型服务能力调大 `--pi-context-length` |
| task 执行超时 | 容器被停止，已生成的文件被回收 | 按需调整 `--timeout` 或 `--pi-max-steps` |
| `--wire-trace full` 无法启动 | `full` 需要显式 API 地址和 host 网络 | 设置显式 API 地址，并保持启用 `--network host` |

</Symptoms>
