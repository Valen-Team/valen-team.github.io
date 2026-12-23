---
title: "WildClawBench"
description: "Run the 60 WildClawBench tasks with Roller: check out the benchmark, load its environment, collect and grade in one command, and map upstream options to Roller."
mdx:
  format: mdx
---

# WildClawBench

WildClawBench has 60 real-scenario OpenClaw tasks in 6 categories. Upstream: [InternLM/WildClawBench](https://github.com/InternLM/WildClawBench).

This guide maps WildClawBench's upstream parameters to Roller settings and identifies options not yet supported. Generic bench-layer mechanics (`bench` block, grading timing, `stage` leak prevention, aggregation) are in [Bench integration and scoring](/roller/benches/bench-format/).

## Shortest path

<Steps>

1. [Install Roller](/roller/start/getting-started/), create the environment file in a fresh checkout and pull the task image.

   ```bash
   git clone https://github.com/InternLM/WildClawBench ~/WildClawBench
   cp ~/WildClawBench/.env.example ~/WildClawBench/.env
   docker pull ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1
   ```

2. Prepare the task data with the `hf` CLI, `yt-dlp`, `ffmpeg` and `modelscope` installed. The Git checkout has the task definitions and scripts. The full suite also needs the [upstream workspace](https://huggingface.co/datasets/internlm/WildClawBench/tree/main/workspace) and video assets.

   ```bash
   hf download internlm/WildClawBench --repo-type dataset --include "workspace/*" --local-dir ~/WildClawBench
   bash ~/WildClawBench/script/prepare.sh
   ```

3. In `~/WildClawBench/my_api.json`, set a model endpoint reachable from the container, a provider and a model ID. This example uses `my-openai-proxy/my-model`. In `~/WildClawBench/.env`, set `MY_PROXY_API_KEY` for the model configuration and `OPENROUTER_API_KEY`, `OPENROUTER_BASE_URL`, `JUDGE_MODEL` and `BRAVE_API_KEY` for grading and search. Load the variables into your shell.

   ```bash
   set -a
   source ~/WildClawBench/.env
   set +a
   ```

4. Replace `--model` with the provider and model ID from your configuration and start collection and grading.

   ```bash
   roller collect --bench wildclawbench --bench-root ~/WildClawBench \
     --model my-openai-proxy/my-model \
     --model-config ~/WildClawBench/my_api.json --parallel 4 \
     --harness openclaw \
     --openclaw-image ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1 \
     --output /tmp/wcb --run-name run1
   ```

   Find the task snapshot and report in `/tmp/wcb/run1/tasks.jsonl` and `/tmp/wcb/run1/bench-report.json`.

</Steps>

The same run can be described in a YAML file and started with `roller bench run`; see
[Benchmark run configuration](/roller/benches/benchmark-standard/):

```bash
roller bench run --config examples/benchmarks/base.yaml \
  --extra-config examples/benchmarks/wildclawbench.yaml
```

## Upstream parameters → Roller equivalents

CLI flags of `eval/run_batch.py`:

| Upstream | Roller | Notes |
| --- | --- | --- |
| `--task` / `--category` | `collect --bench-task-id` / `--bench-category` | Both can be repeated in Roller; an invalid id raises an error instead of silently producing an empty run |
| `--model` | `collect --model` | Repeatable; multi-model Cartesian expansion |
| `--parallel` | `collect --parallel` | |
| `--agent-backend` | `collect --harness` | Defaults to `openclaw`. Alongside `codex`, `claude-code` and `hermes`, Roller also supports `opencode`, `deepseek` and `pi`. Configure an image for the selected Harness |
| `--models-config` | `collect --model-config` | Both sides expand `${ENV}` |
| `--thinking` | `collect --thinking` | The adapter leaves task thinking unset so it does not override the command line |
| `--lobster-env` | `collect --pass-env` | |
| `--lobster-name` | `collect --run-name` | Affects only the artifact directory name |
| `--lobster-workspace` | Unsupported | Upstream uses it for persona files such as SOUL.md / USER.md. In Roller, declare them explicitly in the task's `files.context` |
| `--openclaw-image-model` | partial: `--set-image-model` / `--no-set-image-model` | Roller can use the chat model as the image model or leave it unset; a separate image model is not supported |

Environment variables (`.env`):

| Upstream | Roller | Notes |
| --- | --- | --- |
| `DOCKER_IMAGE` | `collect --openclaw-image` | |
| `GATEWAY_PORT` | `collect --gateway-port` | Roller also provides `--gateway-port-step` for staggering parallel workers |
| `TASKS_SUBDIR` | `ROOT` positional argument of `bench export` | `<root>/tasks_x25` can also be passed: Roller uses `ROOT/tasks` when it exists and otherwise treats `ROOT` itself as the task directory |
| `OUTPUT_SUBDIR` | `collect --output` + `--run-name` | |
| `DEFAULT_MODEL` / `DEFAULT_PARALLEL` | no default-value mechanism | Pass `--model` / `--parallel` explicitly |
| `HTTP_PROXY_INNER` / `HTTPS_PROXY_INNER` / `NO_PROXY_INNER` | host `http_proxy` / `https_proxy` / `no_proxy` | The OpenClaw harness already passes these names by default; see [How environment variables enter the container](#environment-variables) |
| `BRAVE_API_KEY` | Passed through by OpenClaw by default | Used for [Brave search](#search) |
| `OPENROUTER_API_KEY` / `OPENROUTER_BASE_URL` / `JUDGE_MODEL` | Same names | Set the variables declared in each task’s `## Env`. See [environment variables](#environment-variables) |

## How environment variables enter the container {#environment-variables}

Environment variables enter the container in three ways:

| Source | If missing |
| --- | --- |
| Task `## Env` → `runtime.env` (name list) | Preflight fails with `requires missing environment variable X` |
| OpenClaw harness default list (`OPENROUTER_*`, `BRAVE_API_KEY`, `TAVILY_API_KEY`, both-case proxy names) | Silently skipped (empty values are not passed) |
| `--pass-env NAME` | Silently skipped |
| `bench.grade.env` (also from `## Env`) | Missing required variables stop collection before container startup |

During scoring, Roller passes host environment variables to `docker exec` with `-e`. An additional
`--pass-env` is not required.

46 of the 60 tasks declare OpenRouter credentials. Before comparing runs, check that
`OPENROUTER_BASE_URL` and `JUDGE_MODEL` match. Changing the scoring gateway or
judge model affects score comparability.

## Timeouts {#timeouts}

`roller collect --bench wildclawbench` automatically uses each task's `timeout_seconds`. Add `--bench-timeout-multiplier 2` to the command above to double both the task limit and the [budget in the prompt](#prompt-prefix).

For a two-step run, set the multiplier at export time.

```bash
roller bench export wildclawbench ~/WildClawBench --timeout-multiplier 2 -o /tmp/wcb_x2.jsonl
```

Then replace `--bench wildclawbench --bench-root ~/WildClawBench` in the collection command with `--tasks /tmp/wcb_x2.jsonl --task-timeouts`. Keep the model, image and output settings. Omitting `--task-timeouts` uses one `--timeout` for all tasks and leaves the prompt budget unchanged.

When the CLI multiplier is at its default of `1.0`, Roller reads `WILDCLAW_TIMEOUT_MULTIPLIER`. The multiplier must be positive. Roller rounds the scaled seconds up and leaves upstream task files unchanged.

## Optional search proxy {#search}

For Brave search, set `BRAVE_API_KEY` and check that the container can reach the search service. Inspect tool logs for `fetch failed` because a task can still receive a score when search fails.

If you run a Brave-compatible proxy, set `SEARCH_SHIM_HOST_IP` before Roller exports the tasks. The adapter maps `SEARCH_SHIM_HOSTNAME` (default `api.search.brave.com`) to that address in the container's `/etc/hosts`.
For a custom CA, point `SEARCH_SHIM_CERT` at the certificate file. Relative paths resolve from the benchmark checkout root. Before collection run the following command and add `--pass-env NODE_EXTRA_CA_CERTS` to `roller collect`.

```bash
export NODE_EXTRA_CA_CERTS=/usr/local/share/ca-certificates/wildclaw-search-shim.crt
```

## Prompt: the upstream runner prepends a prefix {#prompt-prefix}

Upstream `eval/run_batch.py` adds a 277-character prefix to every user prompt,
including the task's `timeout_seconds`. Despite the variable name
`system_prompt`, this content belongs to the user message. The adapter retains
the prefix so exported prompts match upstream byte for byte. Omitting it would
change the input to all 60 tasks.

## `## Workspace Path` is not the Agent workspace {#workspace-path}

```text
<declared>/
├── exec/    # seed files; the Agent's working directory (present in 60/60 tasks)
├── tmp/     # warmup fixtures (present in 5 tasks) → files.context, placed in <workspace>/tmp
└── gt/      # ground truth (present in 26 tasks) → bench.grade.stage, copied into the container only for grading
```

Mounting the entire `<declared>` directory adds an unwanted path level: skills
and warmup refer to `/tmp_workspace/utils.py`, but the file is located under
`/tmp_workspace/exec/`. It also exposes `gt/` to the Agent. Setting `workspace`
to `<declared>/exec` isolates the answers through the mount layout, without
filtering individual files. The adapter also sets `runtime.workspace_path` to
`/tmp_workspace` on every row, so each Harness works in the directory that task
prompts and graders address by absolute path.

## Section mapping

| Upstream section | Maps to |
| --- | --- |
| `## Prompt` | `prompt` (with the [prompt prefix](#prompt-prefix) prepended) |
| `## Env` | `runtime.env` and `bench.grade.env` |
| `## Warmup` | `runtime.setup` (after the [search shim](#search) wiring) |
| `## Skills` | `files.context` entries with `role: skill` |
| `## Workspace Path` | See [Workspace Path](#workspace-path) |
| `## Automated Checks` | `bench.grade.code` |
| frontmatter `timeout_seconds` | `timeout_seconds` |

## Known pitfalls

- An image may preset `http_proxy`. For example, `wildclawbench-ubuntu:v1.3`
  sets it without a matching `no_proxy`. Requests to a self-hosted gateway
  may time out, leaving `request_count=0` and all tasks exiting in the same
  second. Set `http_proxy`, `https_proxy` and `no_proxy` on the collector as needed. Include any gateway that requires a direct connection in `no_proxy`. A failed `curl` inside the
  container does not by itself prove the service is unreachable: OpenClaw's
  HTTP client does not read `http_proxy` and may still connect.
- The output budget must cover reasoning. Models that return
  `reasoning_content` generate it before the answer. A small `maxTokens` may
  yield `finish_reason: length` with empty `content`. In an existing test,
  the same model returned an empty answer at `max_tokens=16` and finished
  normally at 400. Set `maxTokens` in `--model-config` to allow for long tasks.
- Do not use `info.json` `status` alone to calculate the failure rate.
  `bench report` reads `score.json`. Of four common `status: error` cases,
  three still have valid scores: images in observations, timeouts during tool
  calls, and a final turn with only a tool call and no closing text. See
  [A grading failure is not a 0 score](/roller/benches/bench-format/#grading-failure).
- WildClawBench rows set `bench.grade.grade_on_agent_failure`, so a sample whose
  Agent timed out or exited with an error is still graded on the live workspace,
  as the upstream runner does. The task grader decides its score.
