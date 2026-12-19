---
title: "OpenCode Harness guide"
description: "Pull or build the OpenCode image, connect it to a streaming Chat Completions service with tool calls, run one task, then set context, steps, tools and image input."
mdx:
  format: mdx
---

# OpenCode Harness guide

The OpenCode Harness runs tasks through OpenCode Agent when they need file editing, shell commands, or local-image inspection. It connects to an OpenAI Chat Completions service with streaming and tool-call support.

Roller currently pins [OpenCode](https://opencode.ai/docs/cli/) 1.19.6. For Task fields, see [Task format reference](/roller/tasks/task-format/). For shared outputs, see [Trajectory output file guide](/roller/traces/trajectory-outputs/).

## When to use it

Use the OpenCode Harness when a task needs:

- an OpenAI Chat Completions endpoint with streaming and tool calls.
- shell commands, content search, or file editing.
- local-image inspection with a vision-capable model.
- single-turn, multi-turn, Task Agent, or User Simulator execution.

Pass first-turn images through `files.attach_images`. Subagents are available with native tools and call capture. Long tasks need a sufficiently large context window because automatic compaction is disabled.

## Prerequisites

- Roller installed, and a working Docker daemon or a [remote sandbox](#remote-sandbox).
- An OpenAI Chat Completions service with streaming and tool-call support, with its API address, an API key, and a model ID.

<Steps>

## Prepare the image

Pull the prebuilt image and give it the name Roller uses by default:

```bash
docker pull ghcr.io/valen-team/roller-opencode:1.19.6
docker tag ghcr.io/valen-team/roller-opencode:1.19.6 roller-opencode:1.19.6
```

The prebuilt image is `linux/amd64`. The image contains the pinned OpenCode release and its runtime dependencies. The host does not need Node.js, Bun, or OpenCode.

<details>
<summary>Build the image yourself</summary>

Run this from the Roller repository root:

```bash
docker build -t roller-opencode:1.19.6 docker/opencode
```

The default base image is `python:3.12-slim-bookworm`, with Linux x86_64 and aarch64 support. For another base image, npm registry, or Debian mirror, see [Docker builds and package mirrors](/roller/start/docker-builds/).

</details>

## Configure the model API

The OpenCode Harness reads three settings:

| Setting | Default source | CLI override |
| --- | --- | --- |
| API address | `OPENAI_BASE_URL`, then `https://api.openai.com/v1` | `--opencode-api-base`, or `--api-base` for a single-Harness run |
| API key | `OPENAI_API_KEY` | `--opencode-api-key-env`, or `--api-key-env` for a single-Harness run |
| Model ID | The task `model` or `--model` | Sent to the API unchanged, with the internal `roller/` provider prefix added by OpenCode |

The value of `--opencode-api-key-env` or `--api-key-env` is the name of a host environment variable, not the key itself. The key is read at execution time and is not written to public configuration. Store it in a host variable:

```bash
export ROLLER_OPENCODE_KEY='...'
```

## Run one task

Replace `...` above, the API address, and `model-id` with values from the model service. The command runs a single task so that the configuration can be checked before a larger run:

```bash
roller collect \
  --harness opencode \
  --tasks examples/tasks/tasks.jsonl \
  --model model-id \
  --api-base https://api.example.com/v1 \
  --api-key-env ROLLER_OPENCODE_KEY \
  --docker-image roller-opencode:1.19.6 \
  --limit 1 \
  --output runs \
  --run-name opencode-demo
```

After the command finishes, check:

1. `info.json` in the run directory has `state` set to `finished`.
2. The sample `info.json` has `status` set to `ok`.
3. The sample contains `trace.jsonl`, `trace_ACTF.json`, and `trace_SFT.json`.
4. If the task creates files, the expected files exist under `results/`.

</Steps>

## OpenCode-specific flags {#opencode-cli-flags}

This table lists OpenCode-specific runtime flags only. See [Configure the model API](#configure-the-model-api) for API addresses and keys. See the [CLI reference](/roller/start/cli-reference/) for flags shared by all Harnesses.

| Option | Default / behavior |
| --- | --- |
| `--opencode-image` | Takes precedence over `--docker-image`. If neither is set, `ROLLER_OPENCODE_IMAGE` is used, with `roller-opencode:1.19.6` as the fallback |
| `--opencode-max-steps` | 100 for SkillsBench and 12 otherwise, also bounded by the task timeout |
| `--opencode-context-length` | 128000 tokens by default, minimum 1024. Set it to match the actual model |
| `--opencode-output-tokens` | Maximum output tokens requested per model call. Defaults to 32768 for SkillsBench and 8192 otherwise. Set a positive value below the context window |
| `--opencode-vision` / `--no-opencode-vision` | Declares image-input support to OpenCode. Enabled by default; can be disabled explicitly for text-only models |
| `--opencode-native-tools` | Off. Permits every tool in the native OpenCode registry instead of the fixed `bash/read/write/edit/apply_patch/glob/grep/skill` list. The `task` tool is permitted only with `--capture-calls` |
| `--opencode-deny-tool NAME` | Denies one native tool or permission under `--opencode-native-tools`. Repeat it as needed |
| `--thinking` / `runtime.thinking` | `off/minimal/low/medium/high/xhigh`. `off` maps to `none`. Provider support is required |
| `--wire-trace` | Native requests and tool definitions are captured in every mode. `full` adds HTTP records and requires an explicit API address with `--network host` |
| `--no-keep-thinking` | Removes reasoning from ACTF/SFT only. Native logs and continuation history are retained |

The same settings apply when OpenCode is the Task Agent or User Simulator. After changing the image, API address, context window, step limit, or tool selection, use a new `--run-name` to avoid a conflict with the previous run configuration.

## Remote sandbox {#remote-sandbox}

A single-agent OpenCode task list can run in a remote sandbox instead of a Docker container. `--sandbox-provider NAME --sandbox-template NAME` select the provider and its prebuilt template; `e2b` ships with Roller behind the `e2b` extra, and other providers register under the `roller.sandbox_providers` entry point.

<Steps>

1. Install the provider. For E2B, run `python -m pip install 'roller-agent[e2b]'` in Python 3.11 or later and set `E2B_API_KEY`. For [Alibaba ROCK](https://github.com/Valen-Team/Roller/blob/main/providers/rock/README.md), install `python -m pip install -e ./providers/rock` from a Roller checkout into the collector's environment, set `ROCK_BASE_URL` (and `ROCK_API_KEY` if required), and pass `--sandbox-provider rock --sandbox-template IMAGE@sha256:DIGEST`.
2. Prepare the template as the [OpenCode runtime guide](https://github.com/Valen-Team/Roller/blob/main/docker/opencode/README.md) describes: the pinned OpenCode CLI 1.19.6 and its plugin dependencies, and the collector's `roller-agent` version on its Python path.
3. Set `files.input_mode` to `copy` for tasks with explicit inputs.
4. Run the task list:

   ```bash
   roller collect --tasks tasks.jsonl --harness opencode --model "$MODEL" \
     --opencode-api-base "$MODEL_API_BASE" \
     --sandbox-provider e2b --sandbox-template "$TEMPLATE"
   ```

</Steps>

Roller copies the task outputs to `results/`, the native session to `trace.jsonl` and its ACTF conversion to `trace_ACTF.json`, and records the template version under `provenance` in the sample's `info.json`. The sandbox must reach the model endpoint, directly or through the provider's optional `route_http`. `--wire-trace full --capture-calls` also records the model requests and responses. For `--token-ids`, use a Chat Completions endpoint that returns token IDs and that the collector can also reach.

Tasks with a `user_simulator` or their own Docker image, `--bench` and `--keep-container-on-error` are not available in a remote sandbox. The [remote sandbox quickstart](https://github.com/Valen-Team/Roller/tree/main/examples/cookbook/remote-sandbox-codex-opencode) runs one task with Codex and with OpenCode, starting from dry runs that need no sandbox credentials.

## Multimodal input

OpenCode can use `bash`, `read`, `write`, `edit`, `apply_patch`, `glob`, and `grep`. Vision-capable models and services can open local images through `read`. For a text-only model, disable the image-input declaration with `--no-opencode-vision`.

Images enter the workspace through `files.inputs`, and `read` produces image attachments. Image results are preserved in the native trace, ACTF, and multimodal SFT. Task `messages[].content` currently accepts strings only and cannot contain image blocks directly. To send an input image with the first user message, list it in [`files.attach_images`](/roller/tasks/task-format/). It requires `--opencode-vision`, which is on by default.

## Sessions and trajectories

### Sessions and workspace

Each Agent or Simulator runs in an isolated container and does not read the host OpenCode configuration. Inputs are read-only, Context files are copied to their declared task paths, and output files are collected into the sample `results/` directory.

Multi-turn messages for the same participant resume one OpenCode session, so conversation history and workspace files remain available. Each turn starts a new CLI process, so background process handles do not persist.

Collection does not automatically share sessions, update OpenCode, or enable MCP, subagents, and network tools. Context and skill files remain readable by path.

`--opencode-native-tools` permits the remaining tools of the native registry, including network tools. Subagents stay tied to `--capture-calls`, and the Explore subagent keeps its `bash/read/glob/grep` profile. See [Harness tool availability](/roller/harnesses/tool-availability/).

OpenCode sessions already on a machine, outside a collection, become a run with `roller import --harness opencode`; see [Session import](/roller/traces/import/) and the [OpenCode local import walkthrough](https://github.com/Valen-Team/Roller/tree/main/examples/cookbook/opencode-local-import).

### Trajectory files

A run produces three main trajectory files:

| File | Purpose |
| --- | --- |
| `trace.jsonl` | Records the native OpenCode session and actual model requests for troubleshooting |
| `trace_ACTF.json` | Normalizes the conversation, reasoning, tool calls, and results |
| `trace_SFT.json` | Converts a successful trajectory into training-data format |

Image attachments are preserved in ACTF and multimodal SFT. Tool definitions are taken from the actual model request and are not inferred from call arguments.

Incomplete sessions, empty replies, API errors, truncated replies, corrupt traces, or tool definitions that change unexpectedly are not marked successful. A timeout stops the container and recovers available trajectories and files. When the journal records a context overflow or a tool that is still running, ACTF keeps the observed turns and marks the trajectory unavailable for SFT.

## Troubleshooting

<Symptoms>

| Symptom | Cause | What to do |
| --- | --- | --- |
| The endpoint does not support streaming or tool calls | The OpenCode Harness requires streaming Chat Completions with tool calls | Use a compatible model service |
| A trajectory fails | Incomplete sessions, empty replies, API errors, truncated replies, missing or changed tool definitions, and corrupt JSONL all fail | Inspect `trace.jsonl` to locate the cause |
| Long tasks exceed the context window | Automatic compaction is disabled | Raise `--opencode-context-length` to match the actual capability of the service |
| Task execution times out | The container is stopped and the available artifacts are recovered | Adjust `--timeout` or `--opencode-max-steps` as needed |
| `--wire-trace full` fails to start | `full` needs an explicit API address and host networking | Set an explicit API address and keep `--network host` enabled |

</Symptoms>
