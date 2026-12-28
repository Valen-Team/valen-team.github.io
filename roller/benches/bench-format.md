---
title: "Bench integration and scoring"
description: "How Roller exports a benchmark as Tasks, grades each sample before teardown, keeps answers out of the Agent workspace, and aggregates scores; and how to add a bench."
---

# Bench integration and scoring

Roller destroys the container after a task finishes. The bench layer adds
task export and scoring before that teardown:

1. Convert a checked-out benchmark into a `roller.task/v1` task list
   (`roller bench export`);
2. After the Agent's last turn and before the container is destroyed, run that
   bench's own grader and write the score to
   `score.json`.

`roller collect --bench NAME --bench-root ROOT` performs translation,
collection, grading, and aggregation in one command. The three-step `bench
export` / ordinary `collect` / `bench report` interface remains available for
inspecting or editing the intermediate task JSONL. Registered adapters
are listed by `roller bench list`.

## Grading before teardown

`session.finish()` removes the container, so Roller grades while the workspace is still available.
By default the grader runs in the container. If `bench.grade.collector_files` is nonempty,
Roller copies the listed files to a temporary directory on the collector and runs the grader there.
For example, [VIALS](/roller/benches/vials/) retrieves only `/task/answer.txt`. The collector calls
the judge and keeps the judge key out of the container.

```text
session.start() → per-turn send() → [grader runs here] → session.finish() (destroy the container)
```

`GradedHarness` wraps an `InteractiveHarness` and reuses its run loop, inserting
the grader between the last turn and teardown without changing the wrapped harness.

Only `InteractiveHarness` can provide a live container. Running a bench on a
non-interactive harness therefore raises `TypeError` at startup. The error reports the
missing scoring support before a batch of tasks runs.

## Three seams: why existing code requires few changes

The bench layer uses three existing interfaces:

| Interface | Behavior | Integration |
| --- | --- | --- |
| `load_tasks()` | Does not reject unknown top-level keys | Add a `bench` block to a task row without changing `tasks.py` |
| `_finalize_sample` | Copies everything in `HarnessResult.metadata` except three reserved keys into `info.json["runtime"]` | Scores are saved with metadata, without changing the result schema |
| `finish()` | Destroys the container and is memoized | Use `GradedHarness` to score before teardown without changing the harness |

These mechanisms are additive: ordinary `--tasks` collection retains its
semantics, while bench mode adds per-task timeouts, grading before teardown, a
task snapshot, and an automatic report.

## The `bench` block (`roller.bench/v1`)

Every task row produced by `bench export` has a `bench` block in addition to the
standard task fields:

```json
{
  "schema_version": "roller.task/v1",
  "id": "03_Social_Interaction_task_2_group_chat_zh",
  "harness": "openclaw",
  "prompt": "……",
  "timeout_seconds": 900,
  "workspace": "/abs/path/to/workspace/03_task2/exec",
  "files": {
    "context": [
      {"role": "skill", "source": "/abs/skills/03_task2", "target": "skills/03_task2"},
      {"role": "fixture", "source": "/abs/workspace/03_task2/tmp", "target": "tmp", "capture": "none"}
    ]
  },
  "runtime": {"env": ["OPENROUTER_API_KEY", "JUDGE_MODEL"], "setup": ["python3 mock_server.py &"]},
  "bench": {
    "schema_version": "roller.bench/v1",
    "name": "wildclawbench",
    "category": "03_Social_Interaction",
    "metadata": {"name": "群聊摘要", "modality": "pure-text", "source_path": "…"},
    "grade": {
      "code": "def grade(transcript, workspace_path):\n    ...",
      "env": ["OPENROUTER_API_KEY", "JUDGE_MODEL"],
      "timeout_seconds": 120,
      "workspace_path": "/tmp_workspace",
      "score_key": "overall_score",
      "stage": [{"source": "/abs/workspace/03_task2/gt", "target": "gt"}]
    }
  }
}
```

### `bench.grade` fields

| Field | Default | Description |
| --- | --- | --- |
| `code` | required | Grader Python source. Must contain at least one entry function |
| `entrypoint` | `grade` | Entry function name. Must be a legal identifier |
| `kwargs` | `{}` | Extra arguments passed to the entry function |
| `env` | `[]` | Environment variable names to pass from the host into the grading container |
| `timeout_seconds` | `120` | Grading timeout, 1 to 3600 |
| `needs_transcript` | `true` | Whether the session record must be passed to the grader |
| `workspace_path` | harness default | Absolute workspace path in the container, also the base for collecting files |
| `transcript_path` | derived automatically | Set only when the harness cannot report the session file location itself |
| `score_key` | `overall_score` | Key in the grader return value that is used as the total score |
| `grade_on_agent_failure` | `false` | Grade the live workspace when the Agent timed out or exited with an error; by default such a sample is recorded as unscored |
| `stage` | `[]` | Host paths copied to the grading workspace before scoring. See [`stage`](#stage) |
| `collector_files` | `[]` | File paths relative to the container workspace. A nonempty list selects grading on a copy on the collector |

Grader calling convention:

```python
def grade(
    transcript, workspace_path
):  # transcript is passed only when needs_transcript is set
    ...
    return {"overall_score": 0.75, "detail": {...}}  # must return a dict
```

The function must return a dict. By default Roller copies the runner into the container
with `docker cp`. For collector grading the runner executes in the temporary directory.
Both modes use the `__ROLLER_SCORE__` prefix to distinguish scores from logs on stdout.

### A grading failure is not a 0 score {#grading-failure}

Grading failures are recorded separately from valid zero scores:

- If the grader returns `overall_score: 0.0` normally, the score is a valid 0.
- If the grader crashes, times out or produces unparseable output, or a `stage`
  source is missing on the host, `score.json` still contains a 0 and an `error`
  field. Aggregation counts the sample in `unscored_count` and lists it separately in
  the report.
- In the Git version after 0.8.1, the default report ignores `NaN` and both
  infinities. If the total is missing or non-finite, it averages the remaining
  finite scores. With none left, the sample counts as unscored. Regenerating a
  report from an existing run leaves the raw grader output unchanged.

## `stage`: do not put answers in the Agent workspace {#stage}

Many benches keep ground truth and seed files in the same directory. If the
whole directory is mounted into the container, the Agent can read the answers.
This exposes ground truth to the model and invalidates the evaluation setup.

`stage` copies host files to the container workspace or the temporary directory on the collector after the Agent's last turn
and before grading. Files supplied through `stage` are therefore unavailable
to the model while it works on the task.

Constraints: `source` must be an absolute host path, and `target` must be a
relative path inside the workspace. A target that starts with `/` or contains
`..` is rejected immediately; otherwise a bench definition could write files
anywhere in the container.

A missing host `source` produces a grading error. This distinguishes missing
scoring files from a zero score caused by an incorrect answer.

## Aggregation

`roller bench report <run_dir>` scans samples under the run, reads
`info.json["runtime"]["bench"]`, and aggregates with each bench's
`aggregate()` (default: `mean_aggregate`).

The default mean divides by the full sample count and counts grading failures as 0,
which matches the official reporting method of common benches. The report also lists separately:

- `scored_count` / `unscored_count`
- `scored_average` (mean over successfully scored samples only)
- Per-category mean and sample count
- A list of unscored samples and why

The full-sample mean includes the effect of grading failures; the scored-only
mean excludes those samples. Reporting both helps identify whether grader
failures contributed to a low score.

Markdown and CSV are available on Roller's `main` branch. Until a release includes
them, follow the [source installation instructions](../start/getting-started.md#install-roller)
to install the current `main`, then export the report:

```bash
roller bench report runs/demo --format markdown > report.md
roller bench report runs/demo --format csv --output report.json > report.csv
```

Markdown gives each model and Harness combination one row. CSV repeats that pair's
totals for each category and puts category results in the `category_*` columns.
A pair with no categories gets one row with an empty `category`. Both tables
show scores to four decimal places. When the bench reports `avg@k` or `pass@k`,
the values range from 0 to 1. An empty cell means the value is unavailable.
`--output` saves the full JSON report alongside the table.

Planned rollouts with no sample yet are excluded from the averages. When the
recorded plan exceeds the sample count, Markdown adds a note below the table
and each CSV row shows the run-wide `run_planned_count` and `run_missing_count`.
Otherwise, both CSV count fields are empty.

Use your spreadsheet's CSV import dialog and set `model`, `harness`, and
`category` to **Text** to preserve labels such as `=baseline` literally.

> `bench report` computes scores from `score.json`, without using `info.json`
> `status`. `status: "error"` is often only an SFT export failure (for example
> an image in an observation, where a text-only export would drop data). The
> score on that sample is still valid. Do not use `status` to measure "run
> failure rate."

## Adding a new bench {#6-adding-a-new-bench}

Implement and register an adapter subclass. Its `load()` method converts task
definitions without executing tasks:

```python title="src/roller/benches/mybench.py"
from roller.benches.base import BenchAdapter, BenchBinding, GradeSpec


class MyBenchAdapter(BenchAdapter):
    name = "mybench"
    description = "MyBench: one-line description"

    def load(self, root, *, categories=None, task_ids=None):
        rows = []
        for spec in _iter_upstream_tasks(root):
            binding = BenchBinding(
                name=self.name,
                category=spec.category,
                grade=GradeSpec(code=spec.grader_source, env_names=("JUDGE_MODEL",)),
            )
            rows.append(
                {
                    "schema_version": "roller.task/v1",
                    "id": spec.id,
                    "harness": "openclaw",
                    "prompt": spec.prompt,
                    "timeout_seconds": spec.timeout,
                    "bench": binding.as_dict(),
                }
            )
        return rows
```

Then add one line to the registry in `src/roller/benches/__init__.py`. Optionally,
override `categories()` and `aggregate()` (required only to match the
upstream reporting method).

Account for the following when implementing an adapter:

- Read `categories()` from the actual checkout. Some checkouts omit upstream
  categories, so a hard-coded list can make `--category` select an empty set.
- Report an error for an unknown `--task-id`, so an empty run is not mistaken
  for a completed evaluation.
- Let parsers accept strings instead of `Path`, so parsing can be tested
  without filesystem access.
- Preserve prompt prefixes and suffixes added by the upstream runner, including
  content absent from task files. For example, omitting WildClawBench's
  277-character prefix changes the task input.
- Document required external services at export time. For example, WildClawBench
  `web_search` needs a working search service. A task can still produce a score
  after `fetch failed`. Check [search settings](/roller/benches/wildclawbench/#search) and tool logs before interpreting results.

### Every bench needs a README {#bench-readme}

When an adapter is added, add a page for the bench to this documentation in English and Chinese:
`roller/benches/<name>.md` and its counterpart under `i18n/zh-Hans/` in the [website repository](https://github.com/Valen-Team/valen-team.github.io).
The page describes the bench's configuration and links to this page for shared
behavior. It should include:

1. Commands from cloning upstream through `bench report`;
2. A table mapping upstream options to Roller settings, including CLI flags and
   environment variables;
3. Unsupported upstream options and the differences between similar flags. For example, Roller's WildClawBench timeout multiplier adjusts both the task limit and the budget in the prompt. `--timeout` leaves the prompt unchanged.
4. Required environment variables and whether they need `--pass-env`;
5. Known issues, especially those that affect validity without raising errors,
   with commands to check for them after a run.

Mark unsupported settings in the mapping table so users can check whether
Roller and upstream runs use the same evaluation conditions.

## CLI

Follow the [WildClawBench guide](/roller/benches/wildclawbench/) to prepare the data, image, model configuration and environment variables.

```bash
# List adapters
roller bench list

# Recommended: translate, collect, grade, and report in one command
roller collect --bench wildclawbench --bench-root ~/WildClawBench \
    --bench-category 03_Social_Interaction --model my-openai-proxy/my-model \
    --model-config ~/WildClawBench/my_api.json \
    --harness openclaw --openclaw-image ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1 \
    --parallel 4

# Advanced three-step workflow: translate without executing
roller bench export wildclawbench ~/WildClawBench --output tasks/wcb.jsonl
roller bench export wildclawbench ~/WildClawBench -o /tmp/one.jsonl \
    --category 03_Social_Interaction --task-id 03_Social_Interaction_task_2_chat_action_extraction
roller bench export qwenclawbench /path/to/QwenClawBench -o /tmp/qcb.jsonl \
    --runs-per-task 3

# Collect and grade; --task-timeouts honors each row's timeout_seconds
roller collect --tasks tasks/wcb.jsonl --model my-openai-proxy/my-model \
    --model-config ~/WildClawBench/my_api.json \
    --harness openclaw --openclaw-image ghcr.io/valen-team/roller-wildclaw-base:1.3-clean.1 \
    --task-timeouts --parallel 4 --run-name wcb-manual

# Aggregate (run_dir is positional, not --run)
roller bench report runs/wcb-manual
roller bench report runs/wcb-manual --output report.json
```

Repeat `--category` and `--task-id` to select more tasks. `collect --bench` automatically uses per-task timeouts and saves `tasks.jsonl` and `bench-report.json` in the run directory. After a manual export, add `--task-timeouts` to `collect --tasks` to honor each task’s `timeout_seconds`. Otherwise one `--timeout` applies to all tasks.

`roller bench run --config FILE` starts the same `collect --bench` run from a YAML description;
see [Benchmark run configuration](/roller/benches/benchmark-standard/).

Set the grader’s required environment variables on the collector. Missing required variables stop collection before containers start. Roller supplies the declared variables at grading time. There is no need to pass judge credentials to the Agent with `--pass-env`.

## Supported benches

See each bench's README for its configuration (see [Every bench needs a README](#bench-readme)):

| Bench | `--harness` | README | Summary |
| --- | --- | --- | --- |
| `wildclawbench` | `openclaw` | [WildClawBench](/roller/benches/wildclawbench/) | 60 real-scenario tasks in 6 categories; the grader runs in the container; `gt/` for 26 tasks is supplied through `stage` |
| `skillsbench` | `opencode` | [SkillsBench](/roller/benches/skillsbench/) | Builds each task environment; supports `with-skill` / `no-skill` and official verifiers |
| `pinchbench` | `openclaw` | [PinchBench](/roller/benches/pinchbench/) | Manifest-driven export with automated, LLM-judge, hybrid, and multi-session tasks |
| `qwenclawbench` | `openclaw` | [QwenClawBench](/roller/benches/qwenclawbench/) | 100 tasks in 8 domains; automated/hybrid grading, penalized scores, and repeated runs |
| `swebench-pro` | `openclaw` | [SWE-Bench Pro](/roller/benches/swebench-pro/) | 731 software-engineering tasks across 11 repositories; official instance images, hidden tests, and resolved scoring |
| `vials` | `stirrup` | [VIALS](/roller/benches/vials/) | 161 scientific image questions; offline code execution, an LLM judge called from the collector, and `pass^k` / `avg@k` / `pass@k` |
| `zerobench` | `claude-code` | [ZeroBench](/roller/benches/zerobench/) | 100 main questions or 334 visual sub-questions; deterministic grading with the official strict answer rule |

:::warning[Check the bench page before comparing scores]
Before running, check the README's parameter mappings and unsupported options. Missing configuration may change evaluation conditions without raising an error, making scores unsuitable for direct comparison.
:::

## Reports and failed grading

Reports group results by model (and Harness when needed). Multi-model reports contain no combined average. Every collected sample, including agent startup errors, remains in its model's denominator; category averages use the same rule. Reports show scored and unscored counts and reasons, plus an average over scored samples for diagnosis. Planned requests without any sample are listed separately.

A genuine score of zero is scored. A grader error is unscored and makes collection exit unsuccessfully. Fix its cause and use `--resume --resume-unscored` to rerun only affected samples; the agent is run again because its disposable workspace is gone. `--grader-retries` retries grading before the live container is removed.
