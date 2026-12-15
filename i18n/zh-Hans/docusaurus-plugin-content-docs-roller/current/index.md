---
title: "Roller"
slug: /
description: "在一次性 Docker 容器中运行可调用工具的 Agent，采集轨迹、完成 Benchmark 评分并导出 SFT 数据。"
mdx:
  format: mdx
---

# Roller 文档

Roller 记录每次 Agent 运行的完整过程，包括 prompt、reasoning、工具调用、工具结果、生成文件和运行信息，适用于在不同模型和 Agent 运行时之间重复采集与评测的场景。它在你的 Task 或 7 个 Benchmark 上运行 8 种 Harness，导入本机已有的 4 种 Harness 会话，并以同一种格式写出每次 run，供 Viewer、SFT 训练数据和数据集导出使用：

<ThemedImage alt="Roller 的四种用法。训练数据：roller export --format sft 导出保留 reasoning、图片和上下文压缩分段的 SFT 记录。Benchmark 评测：roller collect --bench 用 8 种 Harness 运行 7 个 Benchmark 并完成各 sample 评分。本机会话：roller import 把本机的 Claude Code、Codex、OpenCode 和 Pi 会话导入成一次 run。数据集：roller export --format hf 导出脱敏后的 Hugging Face 数据集目录。四种用法写的是同一个运行目录，用 roller view 打开。" sources={{light: '/img/roller/hero-zh-Hans.svg', dark: '/img/roller/hero-zh-Hans-dark.svg'}}/>

初次使用 Roller 时，建议先阅读 [Roller 简介](/zh-Hans/roller/start/introduction/)。该页解释 Task、Harness、rollout、run 和 trace，无需配置环境。

<Cards>
<Card title="快速上手" href="/zh-Hans/roller/start/getting-started/" icon="rocket">安装 Roller、执行 dry-run、完成一次采集并打开 Viewer。</Card>
<Card title="Harness 配置" href="/zh-Hans/roller/harnesses/openclaw-configuration/" icon="bot">OpenClaw 及其余七种 Harness 的镜像、模型 API 和参数。</Card>
<Card title="Task" href="/zh-Hans/roller/tasks/task-format/" icon="list-checks">用 roller.task/v1 格式编写自定义 Task。</Card>
<Card title="轨迹与训练数据" href="/zh-Hans/roller/traces/trajectory-outputs/" icon="database">轨迹、SFT、wire trace 与失败保留的确切规则。</Card>
<Card title="Benchmark" href="/zh-Hans/roller/benches/bench-format/" icon="trophy">把 benchmark 导出为 Task，并在容器销毁前用其自带评分器评分。</Card>
<Card title="Cookbook" href="/zh-Hans/roller/cookbook/" icon="book-open">完整的采集案例，从采集命令到发布的轨迹。</Card>
</Cards>

## Roller 的功能

Roller 的输入包括一组 Task、一个或多个模型，以及一个 Harness。Roller 为每个 Task 与模型的组合创建独立的 rollout，并将结果写入结构化的 run 目录。

~~~text
tasks.jsonl × 模型
        │
        ▼
Docker 中的 Agent Harness
        │
        ├─ trace.jsonl       Harness 原生事件
        ├─ trace_ACTF.json   统一分析轨迹
        ├─ trace_SFT.json    标准训练样本
        ├─ results/          Agent 生成的文件
        └─ info.json         状态、usage 与运行来源
~~~

常见用途包括：

- 采集单轮、多轮和工具型 Agent 轨迹。
- 在同一批 Task 上比较模型或 Harness。
- 检查 reasoning、工具调用、工具结果和生成文件。
- 制作统一结构的轨迹或 SFT JSONL。
- 继续中断的采集，并在内置 Viewer 中检查结果。

Roller 需要 Python 3.10+。项目目前使用 Task schema <code>roller.task/v1</code>，处于 Beta 阶段，采用 Apache 2.0 许可证。源码见 [GitHub](https://github.com/Valen-Team/Roller)，技术报告见 [arXiv:2611.40591](https://arxiv.org/abs/2611.40591)（[HF Daily Paper](https://huggingface.co/papers/2611.40591)）。

## 选择 Harness

首次运行教程使用 OpenClaw。成功生成第一条轨迹之前，可一直沿用该流程。需要特定 Agent 运行时或 API 协议时，再选择其他 Harness，并阅读对应的 Harness 指南。

| Harness | 模型服务协议 | 常见用途 |
| --- | --- | --- |
| OpenClaw（默认） | OpenAI Responses 或 Chat Completions | 自定义/开源模型、多模态输入和动态 User Simulator |
| Codex | Responses | Codex CLI 工具轨迹和远程沙箱 |
| Claude Code | Anthropic <code>/v1/messages</code> | Claude Code 工具、native thinking 和远程沙箱 |
| Hermes | OpenAI Chat Completions | 原生请求与工具消息轨迹 |
| OpenCode | OpenAI Chat Completions | 原生 CLI session、文件工具和远程沙箱 |
| DeepSeek Harness | DeepSeek Chat Completions | 原生 SDK session、持久 Bash 和 E2B 沙箱 |
| Pi Agent | OpenAI Chat Completions | 原生 AgentSession 和编程工具 |
| Stirrup | OpenAI Chat Completions | 宿主机 Agent 循环（`code_exec`、`view_image`、`finish`），配合离线容器或远程沙箱 |

八种 Harness 使用相同的 Task、Sample、轨迹和 SFT 格式，也共用 Viewer、重试和 Resume 流程。它们的镜像、API、工具和 reasoning 参数不同。

### 能力矩阵

| Harness | Docker | 远程沙箱 | User Simulator | `--capture-calls` 与 `--token-ids` | `roller import` | 预构建镜像 |
| --- | --- | --- | --- | --- | --- | --- |
| OpenClaw | 支持 | — | 支持 | 支持 | — | 上游（`ghcr.io/openclaw/openclaw:2026.11.10`） |
| Codex | 支持 | 单智能体任务（`--sandbox-provider`） | 支持 | 支持（`--token-ids` 需 `--codex-chat-completions`） | 支持（`~/.codex`） | `ghcr.io/valen-team/roller-codex:0.172.0` |
| Claude Code | 支持 | 支持（`--sandbox-provider`） | 支持 | 支持（`--token-ids` 需 `--claude-chat-completions`） | 支持（`~/.claude`） | 本地构建（`docker/claude-code`） |
| Hermes | 支持 | — | 支持 | 支持 | — | `ghcr.io/valen-team/roller-hermes:8fc037444731` |
| OpenCode | 支持 | 单智能体任务（`--sandbox-provider`） | 支持 | 支持 | 支持（`~/.local/share/opencode`） | `ghcr.io/valen-team/roller-opencode:1.19.6` |
| DeepSeek Harness | 支持 | 仅 WildClawBench（`e2b` / `roller.sandbox_providers`） | 支持 | 支持 | — | `ghcr.io/valen-team/roller-deepseek:0.2.2rc2` |
| Pi Agent | 支持 | — | 支持 | 支持 | 支持（`~/.pi/agent/sessions`） | `ghcr.io/valen-team/roller-pi:1.6.1` |
| Stirrup | 支持 | 支持（`roller.sandbox_providers`） | — | 支持 | — | 基础镜像（`python:3.13-slim`） |
