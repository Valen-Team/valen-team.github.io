---
title: "WildClawBench"
description: "用 Roller 运行 WildClawBench 的 60 个任务：检出 benchmark、加载环境变量、一条命令完成采集与评分，并把上游选项对应到 Roller。"
mdx:
  format: mdx
---

# WildClawBench

WildClawBench 包含 60 个真实场景 OpenClaw 任务，分 6 个类别。上游：[InternLM/WildClawBench](https://github.com/InternLM/WildClawBench)。

本页介绍 WildClawBench 的上游参数、对应的 Roller 配置，以及尚未支持的设置。bench 层通用机制（`bench` 块、grading 时序、`stage` 防泄漏、聚合口径）见 [Bench 接入与评分](/roller/benches/bench-format/)。

## 最短路径

<Steps>

1. 按[入门指南](/roller/start/getting-started/)安装 Roller。首次检出 WildClawBench 时，创建 `.env` 并拉取任务镜像。

   ```bash
   git clone https://github.com/InternLM/WildClawBench ~/WildClawBench
   cp ~/WildClawBench/.env.example ~/WildClawBench/.env
   docker pull ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1
   ```

2. 准备任务数据。请先安装 `hf` CLI、`yt-dlp`、`ffmpeg` 和 `modelscope`。Git 仓库包含任务说明和脚本，运行完整套件还需要[上游工作区](https://huggingface.co/datasets/internlm/WildClawBench/tree/main/workspace)和视频等素材。

   ```bash
   hf download internlm/WildClawBench --repo-type dataset --include "workspace/*" --local-dir ~/WildClawBench
   bash ~/WildClawBench/script/prepare.sh
   ```

3. 在 `~/WildClawBench/my_api.json` 中填写容器可访问的模型地址、提供商和模型 ID。示例使用 `my-openai-proxy/my-model`。在 `~/WildClawBench/.env` 中设置配置文件引用的 `MY_PROXY_API_KEY`，以及评分和搜索所需的 `OPENROUTER_API_KEY`、`OPENROUTER_BASE_URL`、`JUDGE_MODEL` 和 `BRAVE_API_KEY`。在当前 shell 加载这些变量。

   ```bash
   set -a
   source ~/WildClawBench/.env
   set +a
   ```

4. 将 `--model` 换成配置文件中的提供商和模型 ID，然后启动采集和评分。

   ```bash
   roller collect --bench wildclawbench --bench-root ~/WildClawBench \
     --model my-openai-proxy/my-model \
     --model-config ~/WildClawBench/my_api.json --parallel 4 \
     --harness openclaw \
     --openclaw-image ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1 \
     --output /tmp/wcb --run-name run1
   ```

   任务快照和报告保存在 `/tmp/wcb/run1/tasks.jsonl` 和 `/tmp/wcb/run1/bench-report.json`。

</Steps>

同一次运行也可以写成 YAML 文件，并通过 `roller bench run` 启动，见
[Benchmark 运行配置](/roller/benches/benchmark-standard/)：

```bash
roller bench run --config examples/benchmarks/base.yaml \
  --extra-config examples/benchmarks/wildclawbench.yaml
```

## 上游参数 → Roller 对应项

`eval/run_batch.py` 的 CLI 参数：

| 上游 | Roller | 备注 |
| --- | --- | --- |
| `--task` / `--category` | `collect --bench-task-id` / `--bench-category` | Roller 中两者均可重复传入；无效的 id 会报错，不会静默产生空运行 |
| `--model` | `collect --model` | 可重复，多模型笛卡尔展开 |
| `--parallel` | `collect --parallel` | |
| `--agent-backend` | `collect --harness` | 默认使用 `openclaw`。除 `codex`、`claude-code` 和 `hermes` 外，Roller 还支持 `opencode`、`deepseek` 和 `pi`。请为所选 Harness 配置对应镜像 |
| `--models-config` | `collect --model-config` | 两者均支持 `${ENV}` 展开 |
| `--thinking` | `collect --thinking` | adapter 不在 task 中固定 thinking，避免覆盖命令行设置 |
| `--lobster-env` | `collect --pass-env` | |
| `--lobster-name` | `collect --run-name` | 仅影响产物目录名 |
| `--lobster-workspace` | 未支持 | 上游用于注入 SOUL.md / USER.md 等角色配置。Roller 中须在 task 的 `files.context` 中显式声明 |
| `--openclaw-image-model` | 部分：`--set-image-model` / `--no-set-image-model` | Roller 支持使用同一个 chat model 或不设置 image model，暂不支持为 image tool 单独指定模型 |

环境变量（`.env`）：

| 上游 | Roller | 备注 |
| --- | --- | --- |
| `DOCKER_IMAGE` | `collect --openclaw-image` | |
| `GATEWAY_PORT` | `collect --gateway-port` | Roller 另提供 `--gateway-port-step`，用于错开并行 worker |
| `TASKS_SUBDIR` | `bench export` 的 `ROOT` 位置参数 | 也可传入 `<root>/tasks_x25`：若 `ROOT/tasks` 存在则使用该目录，否则将 `ROOT` 本身作为任务目录 |
| `OUTPUT_SUBDIR` | `collect --output` + `--run-name` | |
| `DEFAULT_MODEL` / `DEFAULT_PARALLEL` | 无默认值机制 | 显式传入 `--model` / `--parallel` |
| `HTTP_PROXY_INNER` / `HTTPS_PROXY_INNER` / `NO_PROXY_INNER` | 宿主机 `http_proxy` / `https_proxy` / `no_proxy` | OpenClaw harness 默认透传这些变量名，见[环境变量如何进入容器](#environment-variables) |
| `BRAVE_API_KEY` | OpenClaw 默认透传同名变量 | 用于 [Brave 搜索](#search) |
| `OPENROUTER_API_KEY` / `OPENROUTER_BASE_URL` / `JUDGE_MODEL` | 同名 | 按任务的 `## Env` 声明设置，见[环境变量如何进入容器](#environment-variables) |

## 环境变量如何进入容器 {#environment-variables}

环境变量通过三种方式进入容器：

| 来源 | 缺失时 |
| --- | --- |
| 任务 `## Env` → `runtime.env`（名字清单） | 预检失败，报错 `requires missing environment variable X` |
| OpenClaw harness 默认清单（`OPENROUTER_*`、`BRAVE_API_KEY`、`TAVILY_API_KEY`、大小写两种形式的 proxy 变量） | 静默跳过（值为空时不传递） |
| `--pass-env NAME` | 静默跳过 |
| `bench.grade.env`（同样来自 `## Env`） | 仅警告：`grading environment variable X is unset` |

评分时，host 环境变量通过 `-e` 传给 `docker exec`，无需额外设置 `--pass-env`。

60 个任务中有 46 个声明了 OpenRouter 凭据。比较两个 run 前，应确认 `OPENROUTER_BASE_URL`
和 `JUDGE_MODEL` 一致；不同的评分网关或 judge 模型会影响分数可比性。

## 超时 {#timeouts}

`roller collect --bench wildclawbench` 自动使用每个任务的 `timeout_seconds`。在上述命令中加入 `--bench-timeout-multiplier 2` 可将每个任务的时限翻倍，并同步调整[提示词中的预算](#prompt-prefix)。

如果分两步执行，在导出时设置倍数。

```bash
roller bench export wildclawbench ~/WildClawBench --timeout-multiplier 2 -o /tmp/wcb_x2.jsonl
```

采集时将上例的 `--bench wildclawbench --bench-root ~/WildClawBench` 替换为 `--tasks /tmp/wcb_x2.jsonl --task-timeouts`，保留模型、镜像和输出参数。省略 `--task-timeouts` 会使用统一的 `--timeout`，提示词中的预算不变。

当命令行倍数为默认值 `1.0` 时，Roller 会读取 `WILDCLAW_TIMEOUT_MULTIPLIER`。倍数必须为正数，调整后的秒数向上取整。导出不修改上游任务文件。

## 可选的搜索代理 {#search}

使用 Brave 搜索时，请配置 `BRAVE_API_KEY` 并确认容器可以访问搜索服务。即使搜索失败，任务仍可能有分数，请在工具日志中检查 `fetch failed`。

如果使用自建的 Brave 兼容代理，在 Roller 导出任务前设置 `SEARCH_SHIM_HOST_IP`。适配器会向容器的 `/etc/hosts` 写入该地址与 `SEARCH_SHIM_HOSTNAME`（默认 `api.search.brave.com`）的映射。
如需自定义 CA，请用 `SEARCH_SHIM_CERT` 指定证书文件，相对路径从基准仓库根目录解析。在采集前运行以下命令，并在 `roller collect` 中加入 `--pass-env NODE_EXTRA_CA_CERTS`。

```bash
export NODE_EXTRA_CA_CERTS=/usr/local/share/ca-certificates/wildclaw-search-shim.crt
```

## Prompt：上游 runner 会添加前缀 {#prompt-prefix}

上游 `eval/run_batch.py` 在每个任务的 user prompt 前添加一段 277 字符的前缀，
其中写入该任务的 `timeout_seconds`。变量虽然名为 `system_prompt`，内容仍属于 user 消息。
Adapter 保留这段前缀，使导出的 prompt 与上游逐字节一致；遗漏它会改变全部 60 个任务的输入。

## `## Workspace Path` 不是 Agent 的工作目录 {#workspace-path}

```text
<declared>/
├── exec/    # 种子文件 —— 这才是 Agent 的工作目录（60/60 个任务都有）
├── tmp/     # warmup 用的 fixture（5 个任务有）→ files.context，落到 <workspace>/tmp
└── gt/      # ground truth（26 个任务有）→ bench.grade.stage，评分时才进容器
```

挂载整个 `<declared>` 目录会使种子文件多出一层路径：skill 和 warmup 引用
`/tmp_workspace/utils.py`，文件却位于 `/tmp_workspace/exec/` 下。同时，Agent 会获得
读取 `gt/` 的权限。因此 `workspace` 指向 `<declared>/exec`，通过挂载范围隔离答案，
无需再过滤文件。Adapter 同时为每个 task 设置 `runtime.workspace_path` 为
`/tmp_workspace`，各 Harness 的工作目录与任务 prompt 和 grader 中的绝对路径一致。

## 段落映射总表

| 上游段落 | 映射到 |
| --- | --- |
| `## Prompt` | `prompt`（前置 [prompt 前缀](#prompt-prefix)） |
| `## Env` | `runtime.env` 和 `bench.grade.env` |
| `## Warmup` | `runtime.setup`（位于 [search shim](#search) 配置之后） |
| `## Skills` | `files.context` 的 `role: skill` 条目 |
| `## Workspace Path` | 见 [Workspace Path](#workspace-path) |
| `## Automated Checks` | `bench.grade.code` |
| frontmatter `timeout_seconds` | `timeout_seconds` |

## 已知问题

- 镜像可能预设 `http_proxy`。例如 `wildclawbench-ubuntu:v1.3` 设置了代理，却未配置
  `no_proxy`，可能使自建 gateway 的请求超时，出现 `request_count=0` 和全部任务
  在同一秒退出的情况。请按需在采集端设置 `http_proxy`、`https_proxy` 和 `no_proxy`，并在 `no_proxy` 中列出直连的网关地址。容器内 `curl` 请求失败也不能单独证明服务不可达：OpenClaw 的 HTTP
  客户端不读取 `http_proxy`，可能仍能连接。
- 输出预算需要覆盖 reasoning。返回 `reasoning_content` 的模型先生成推理，再生成正文。
  `maxTokens` 过小时可能返回 `finish_reason: length` 和空 `content`。已有测试中，
  同一模型在 `max_tokens=16` 时 `content` 为空，设为 400 后正常结束。
  应按长任务需求设置 `--model-config` 中的 `maxTokens`。
- 不能仅凭 `info.json` 的 `status` 统计失败率。`bench report` 读取 `score.json`。
  四种常见的 `status: error` 情况中，有三种仍有有效分数：observation 包含图片、
  工具调用中途超时、末轮只有工具调用而没有收尾文本。见
  [grading 失败不等于 0 分](/roller/benches/bench-format/#grading-failure)。
- WildClawBench 的 task 设置了 `bench.grade.grade_on_agent_failure`：Agent 超时或
  报错退出后，Roller 仍对存活的 workspace 评分，与上游 runner 一致。分数由任务
  grader 决定。
