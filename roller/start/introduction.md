---
title: "Introduction"
description: "What Roller records, how a run goes from Tasks to saved trajectories, and the terms the rest of this handbook uses."
mdx:
  format: mdx
---

# Introduction

Roller is a command-line tool that runs tool-using AI agents in isolated environments and keeps a complete record of each execution. The inputs are tasks, model access, and a Harness. Roller runs each task and model combination in a disposable Docker container, then copies the trace and any requested files back to the host.

This record makes repeated agent runs easier to compare, inspect, and reuse. A team can use the same task set to evaluate several models, review tool calls, build training data, or reproduce a failed run.

## The problem Roller solves

An agent run contains more than its final answer. It may also depend on:

- the prompt, input files, and workspace instructions.
- the model and API protocol.
- the tools exposed by the agent runtime.
- reasoning returned by the model.
- tool calls, tool results, and files written during the task.
- timeout, retry, and version settings.

Saving only the final response loses most of that context. Roller keeps the task definition, runtime settings, native events, normalized trace, and file outputs together under one run directory.

## How a run works

<Steps>

1. **Describe the work.** Write one or more Tasks in JSON or JSONL. A Task can contain a prompt, input files, Context files, setup commands, and an output directory.
2. **Choose how the agent runs.** Select a Harness and a model. The Harness starts the agent runtime and connects it to its tools and model API.
3. **Check the plan.** A dry-run validates the tasks and shows which rollouts Roller will create.
4. **Run in isolation.** Every Task and model combination runs in its own Docker container, or in a remote sandbox for the Harnesses that support one.
5. **Inspect or reuse the result.** Open the run in the Viewer, compare traces, or collect the generated SFT records.

</Steps>

```text
Tasks + models + Harness
            │
            ▼
    isolated rollouts
            │
            ├─ native trace
            ├─ normalized trace
            ├─ SFT sample
            └─ generated files and run metadata
```

The following figure shows the components of a run: the host process with the Collector, the request proxy and the trace converters, and one Docker container or remote sandbox per rollout. `roller import` feeds local sessions to the same converters without a container. Blue arrows mark model calls; dashed elements are optional or conditional.

<ThemedImage alt="Roller architecture: the host process loads and snapshots tasks, the Collector starts one Docker container or remote sandbox per rollout, model calls pass through the request proxy, and the trace converters write samples to the run directory; roller import feeds local sessions to the same converters, and the Viewer, training, bench reports and dataset exports read the run directory" sources={{light: '/img/roller/architecture-en.svg', dark: '/img/roller/architecture-en-dark.svg'}}/>

Each rollout passes through the following stages. The Collector retries a failed attempt up to `--retries` times before it finalizes the sample.

<ThemedImage alt="Lifecycle of one rollout: Resume check, container or sandbox start, turns with model calls and an optional User Simulator, optional bench grading, teardown, trace conversion, and retry or finalization" sources={{light: '/img/roller/lifecycle-en.svg', dark: '/img/roller/lifecycle-en-dark.svg'}}/>

## Common terms in the handbook

| Term | Meaning |
| --- | --- |
| **Task** | The work given to the agent, together with its inputs, Context, setup, and expected output location. |
| **Harness** | The agent runtime integration that starts the agent, exposes tools, and communicates with the model service. |
| **Rollout** | One attempt to run one Task with one model. |
| **Run** | A named batch containing one or more rollouts. |
| **Trace** | The recorded conversation, reasoning, tool calls, and tool results from a rollout. |
| **Viewer** | Roller's built-in read-only web interface for inspecting Tasks, trace timelines, tool calls, and run information. |

Knowledge of the file formats is not required before the first run. The [Getting started](/roller/start/getting-started/) guide uses OpenClaw to produce one trajectory and opens it in the Viewer.

## What Roller produces

A successful rollout normally contains:

| Output | Purpose |
| --- | --- |
| <code>trace.jsonl</code> | Keeps the Harness-native events for debugging and future conversion. |
| <code>trace_ACTF.json</code> | Represents traces from different Harnesses in one analysis and visualization format. |
| <code>trace_SFT.json</code> | Stores a linear SFT record when conversion is available. |
| <code>sft_segments/</code> | Stores compacted context windows listed in the sample's <code>info.json</code>. |
| <code>results/</code> | Contains files that the Task asked the agent to create. |
| <code>info.json</code> | Records status, timing, usage, versions, and provenance. |

The run also contains a combined <code>sft.jsonl</code> for eligible linear samples. Compacted segments remain in each sample directory. [Trajectory outputs](/roller/traces/trajectory-outputs/) specifies the exact retention and failure rules.

## Importing sessions you already have

`roller import` turns the agent sessions already on your machine into a run without a container, a model endpoint or a task list. It reads four Harnesses, and each session becomes a sample with its native session and ACTF trajectory, like a collected one. Whether a session also exports SFT depends on what the Harness recorded:

| Harness | Sessions read | SFT export |
| --- | --- | --- |
| Claude Code | `~/.claude/projects` | One linear record, unless the context was compacted |
| Codex | `~/.codex/sessions`, `~/.codex/archived_sessions` | One linear record, unless the context was compacted |
| OpenCode | `opencode.db` in `~/.local/share/opencode` | One linear record, unless the context was compacted |
| Pi | `~/.pi/agent/sessions` | One record per model call, only when the captured Calls are saved next to the session and every call verifies against them |

[Session import](/roller/traces/import/) lists the files read, the cases without SFT and how to prepare an upload.

## Choosing a Harness

A Harness determines which agent runtime and tools perform the task. Roller currently supports eight: OpenClaw, Codex, Claude Code, Hermes, OpenCode, DeepSeek Harness, Pi Agent, and Stirrup.

When learning Roller without a requirement for a specific agent runtime, start with OpenClaw. The first-run guide uses OpenClaw because it supports both OpenAI Responses and Chat Completions style services. For another runtime, follow its dedicated Harness guide.

## Where to go next

<Cards>
<Card title="Getting started" href="/roller/start/getting-started/" icon="rocket">Run Roller for the first time.</Card>
<Card title="Task format" href="/roller/tasks/task-format/" icon="list-checks">Define custom inputs and prompts.</Card>
<Card title="Harness setup" href="/roller/harnesses/openclaw-configuration/" icon="bot">Choose or configure an agent runtime.</Card>
<Card title="Trajectory outputs" href="/roller/traces/trajectory-outputs/" icon="database">Understand every generated file.</Card>
</Cards>
