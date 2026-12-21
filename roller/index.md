---
title: "Roller"
slug: /
description: "Run tool-using agents in disposable Docker containers, collect their trajectories, grade benchmark tasks and export SFT data."
mdx:
  format: mdx
---

# Roller documentation

Roller records the full process of every agent run: prompts, reasoning, tool calls, tool results, generated files, and run metadata. It is designed for repeatable data collection and evaluation across different models and agent runtimes. It runs eight Harnesses on your Tasks or on seven benchmarks, imports the sessions of four Harnesses already on your machine, and writes every run in the same format for the Viewer, SFT training data and dataset exports:

<ThemedImage alt="Four uses of Roller. Training data: roller export --format sft writes SFT records that keep reasoning, images and compacted-context segments. Benchmarks: roller collect --bench runs eight Harnesses on seven benchmarks and grades each sample. Local sessions: roller import turns the Claude Code, Codex, OpenCode and Pi sessions on this machine into a run. Datasets: roller export --format hf writes a redacted Hugging Face dataset folder. Every path writes the same run directory, which roller view opens." sources={{light: '/img/roller/hero-en.svg', dark: '/img/roller/hero-en-dark.svg'}}/>

New users should read the [Introduction](/roller/start/introduction/) first. It explains Task, Harness, rollout, run, and trace, and requires no setup.

<Cards>
<Card title="Getting started" href="/roller/start/getting-started/" icon="rocket">Install Roller, run a dry-run, collect one batch, and open the Viewer.</Card>
<Card title="Harness setup" href="/roller/harnesses/openclaw-configuration/" icon="bot">Images, model APIs and options for OpenClaw and the other seven Harnesses.</Card>
<Card title="Tasks" href="/roller/tasks/task-format/" icon="list-checks">Write custom Tasks in the roller.task/v1 format.</Card>
<Card title="Traces and training data" href="/roller/traces/trajectory-outputs/" icon="database">The exact trace, SFT, wire-trace, and failure-retention rules.</Card>
<Card title="Benchmarks" href="/roller/benches/bench-format/" icon="trophy">Export a benchmark as Tasks and run its own grader in the container before teardown.</Card>
<Card title="Cookbook" href="/roller/cookbook/" icon="book-open">Complete runs, from the collection command to the published trajectories.</Card>
</Cards>

## What Roller does

Roller takes a set of Tasks, one or more models, and a Harness as input. It creates an isolated rollout for every Task and model combination, then writes the results to a structured run directory.

~~~text
tasks.jsonl × models
        │
        ▼
Agent Harness in Docker
        │
        ├─ trace.jsonl       Harness-native events
        ├─ trace_ACTF.json   unified analysis trace
        ├─ trace_SFT.json    standard training sample
        ├─ results/          files produced by the agent
        └─ info.json         status, usage, and provenance
~~~

Common uses include:

- collecting single-turn, multi-turn, and tool-using Agent trajectories.
- comparing models or Harnesses on the same Tasks.
- reviewing reasoning, tool calls, tool results, and generated files.
- preparing normalized traces or SFT JSONL.
- resuming interrupted collection and inspecting results in the built-in Viewer.

Roller requires Python 3.10+. The project currently uses Task schema <code>roller.task/v1</code>. It is in Beta and licensed under Apache 2.0. Source: [GitHub](https://github.com/Valen-Team/Roller) · Technical report: [arXiv:2611.40591](https://arxiv.org/abs/2611.40591) ([HF Daily Paper](https://huggingface.co/papers/2611.40591)).

## Choose a Harness

The first-run guide uses OpenClaw. That path is sufficient until one successful trajectory has been produced. The other Harnesses apply when a specific agent runtime or API protocol is required; read the matching Harness guide then.

| Harness | Model API | Typical use |
| --- | --- | --- |
| OpenClaw (default) | OpenAI Responses or Chat Completions | Custom/open models, multimodal input, and dynamic User Simulator |
| Codex | Responses | Codex CLI tool trajectories and remote sandboxes |
| Claude Code | Anthropic <code>/v1/messages</code> | Claude Code tools, native thinking, and remote sandboxes |
| Hermes | OpenAI Chat Completions | Native request and tool-message traces |
| OpenCode | OpenAI Chat Completions | Native CLI sessions, file tools and remote sandboxes |
| DeepSeek Harness | DeepSeek Chat Completions | Native SDK sessions, persistent Bash, and remote sandboxes |
| Pi Agent | OpenAI Chat Completions | Native AgentSession and coding tools |
| Stirrup | OpenAI Chat Completions | Host-side agent loop (`code_exec`, `view_image`, `finish`) with offline containers or remote sandboxes |

All eight use the same Task, Sample, trace, and SFT formats, as well as the same Viewer, retry, and Resume workflow. Their images, APIs, tools, and reasoning options differ.

### Capability matrix

| Harness | Docker | Remote sandbox | User Simulator | `--capture-calls` & `--token-ids` | `roller import` | Prebuilt image |
| --- | --- | --- | --- | --- | --- | --- |
| OpenClaw | Yes | — | Yes | Yes | — | Upstream (`ghcr.io/openclaw/openclaw:2026.11.10`) |
| Codex | Yes | Single-agent tasks (`--sandbox-provider`) | Yes | Yes (`--codex-chat-completions` for `--token-ids`) | Yes (`~/.codex`) | `ghcr.io/valen-team/roller-codex:0.172.0` |
| Claude Code | Yes | Yes (`--sandbox-provider`) | Yes | Yes (`--claude-chat-completions` for `--token-ids`) | Yes (`~/.claude`) | Build locally (`docker/claude-code`) |
| Hermes | Yes | — | Yes | Yes | — | `ghcr.io/valen-team/roller-hermes:8fc037444731` |
| OpenCode | Yes | Single-agent tasks (`--sandbox-provider`) | Yes | Yes | Yes (`~/.local/share/opencode`) | `ghcr.io/valen-team/roller-opencode:1.19.6` |
| DeepSeek Harness | Yes | WildClawBench only (`e2b` / `roller.sandbox_providers`) | Yes | Yes | — | `ghcr.io/valen-team/roller-deepseek:0.2.2rc2` |
| Pi Agent | Yes | — | Yes | Yes | Yes (`~/.pi/agent/sessions`) | `ghcr.io/valen-team/roller-pi:1.6.1` |
| Stirrup | Yes | Yes (`roller.sandbox_providers`) | — | Yes | — | Base image (`python:3.13-slim`) |
