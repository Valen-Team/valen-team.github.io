---
title: "Session import"
description: "Turn the Claude Code, Codex, OpenCode and Pi sessions already on this machine into a Roller run, read them in the Viewer, export SFT records and prepare an upload."
mdx:
  format: mdx
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Session import

`roller import` turns the Claude Code, Codex, OpenCode and Pi sessions already on this machine into a Roller run. Each session becomes one sample with its native session, its ACTF trajectory and, when one can be made, its SFT record. The Viewer and `roller export --format atif|sft|hf` then read the run like a collected one. No Docker, model endpoint or task list is needed.

Claude Code and Codex import is part of Roller 0.5.0 and later, OpenCode and Pi import of Roller 0.8.0 and later:

<Tabs groupId="python-installer">
<TabItem value="uv" label="uv">

```bash
uv tool install roller-agent
```

</TabItem>
<TabItem value="pip" label="pip">

```bash
python -m pip install roller-agent
```

</TabItem>
</Tabs>

## Import

List what would be imported, by project, without writing anything:

```bash
roller import --dry-run
```

Import every session into `runs/my-sessions` and open it:

```bash
roller import --output runs --run-name my-sessions
roller view runs/my-sessions
```

The command ends with a summary: new, updated, unchanged, empty and failed sessions, the subagent sessions left out, and how many samples have an SFT record. A failed session is listed with its error, and the exit code is 1.

| Flag | Default | Purpose |
| --- | --- | --- |
| `PATH ...` | The session directories below | Imports these session files or directories instead |
| `--harness` | All four | Imports only `claude-code`, `codex`, `opencode` or `pi` sessions |
| `--output` | `runs` | Sets the output root |
| `--run-name` | `imported` | Sets the run directory name |
| `--since YYYY-MM-DD` | All | Imports the sessions that started on or after this date |
| `--project GLOB` | All | Imports the sessions whose project, the last directory of their working directory, matches; can be repeated |
| `--parallel N` | `4` | Converts N sessions at once |
| `--dry-run` | Off | Prints sessions, size and dates by project without writing anything |

A run of a few thousand sessions takes a few minutes. Compressed Codex sessions are stored decompressed in the run, so leave room for about three times the size of the session directories.

## What is imported

| Harness | Read | Left out |
| --- | --- | --- |
| Claude Code | `<projects>/<project>/<session>.jsonl` under `~/.claude/projects`, or `$CLAUDE_CONFIG_DIR/projects` | Subagent sessions in `<session>/subagents/` and `agent-*.jsonl` |
| Codex | `rollout-*.jsonl` and `rollout-*.jsonl.zst` under `~/.codex/sessions` and `~/.codex/archived_sessions`, or below `$CODEX_HOME` | Rollouts whose `session_meta` names a subagent source |
| OpenCode | The SQLite database `opencode.db` in `$OPENCODE_DATA_DIR`, `$XDG_DATA_HOME/opencode` or `~/.local/share/opencode`, and the older `storage/` layout of the same directory | Sessions with a parent session, which OpenCode creates for subagents |
| Pi | Pi v1.6.1 v3 JSONL sessions under `~/.pi/agent/sessions`, recognized by their first-line session header | `<session>.jsonl.calls.jsonl`, the captured Calls read for SFT |

- A subagent's work reaches the parent session as the result of the tool call that started it, which stays in the parent's trajectory.
- A Codex session found more than once is imported from `sessions/` before `archived_sessions/`, and from `.jsonl` before `.jsonl.zst`. A Claude Code session that was continued in another project directory is imported from its longest file.
- A session without a model reply, for example one that holds only queued prompts, is counted as empty and has no sample.

To try OpenCode import without an OpenCode history, the [OpenCode local import walkthrough](https://github.com/Valen-Team/Roller/tree/main/examples/cookbook/opencode-local-import) generates a synthetic `opencode.db`, imports it twice and exports the sample as ATIF, offline.

Each sample lies in `samples/<model>/<index>_<session id>/`:

| File | Content |
| --- | --- |
| `trace.jsonl` | The native session, decompressed for `.jsonl.zst` files. An OpenCode session is written from its database as an OpenCode journal; a Pi session is copied byte for byte, sibling branches and compaction records included |
| `trace_ACTF.json` | The unified trajectory. User messages that the Harness injected, such as `<system-reminder>`, stay in it, because the model read them |
| `trace_SFT.json` | The SFT record, when the session can form one (see [SFT records](#sft-records)) |
| `sft_segments/` | Pi only: one record per verified model call, in place of `trace_SFT.json` |
| `info.json` | Model, usage, timing, `title`, `project`, and `provenance.import`: the source file, its size and modification time, the session id, working directory, CLI version, git branch, commit and remote, and the session it continues |

The model of a sample is the one that answered most often in the session; every model is listed in `provenance.import.models`.

Pi keeps every branch of a conversation in one file. The trajectory, and the Viewer, show the branch Pi reopens from disk: Roller starts at the last entry of the file and follows each entry's parent back to the root, without splicing in sibling replies.

## Importing again

Running the same command again imports new sessions and re-imports a session whose file size or modification time changed, into the same sample directory. Unchanged sessions are skipped. A session still being written is imported as far as it goes and updated on the next run.

## Titles in the Viewer

The Viewer lists an imported run newest first. Each session shows a title, with its project and start date below, and the search covers titles and projects.

The title is the Claude Code session name when one was set or generated, and otherwise the first user message that the user typed. Text the Harness injected into user messages, such as `<system-reminder>`, `<environment_context>`, command output and image placeholders, is skipped. The title does not change the trajectory.

## SFT records

`roller export runs/my-sessions --format sft` writes the SFT records with an index; the index of an imported sample adds three fields:

| Field | Values |
| --- | --- |
| `tools_source` | `captured`: the tool definitions the session recorded. `captured_merged`: the session recorded several tool lists, for example after a tool search loaded more tools, and the record lists every tool with its last definition. `inferred`: the session recorded none, and the tools are built from the calls with the argument names they used |
| `system_prompt_source` | `captured` or `missing` |
| `parent_session_id` | The session this one continues or forks from; the record repeats its history, so use it to deduplicate |

Claude Code records the system prompt and tools of its requests in recent versions; older sessions have no system prompt and inferred tools. Codex records its system prompt in every version, and its tool definitions in recent versions.

Claude Code, Codex and OpenCode sessions form one linear record. An OpenCode message with a non-image attachment keeps the text OpenCode saved for the model when it has one, and otherwise the session has no record and the reason names the attachment.

A session has no SFT record when:

- the model context was compacted, since one record cannot represent the context before and after;
- a tool result holds a `document` block;
- the text already contains a literal `<image>`, which the multimodal record format reserves;
- the model called a tool whose definition the session never loaded.

The reason of each sample is in `runtime.trajectory_conversion` of its `info.json`, and `roller export --format sft` counts the samples it left out.

### Pi sessions

A Pi session alone does not show what the model received, because Pi can rewrite a request after saving its entries. A Pi sample has an SFT export only when the Calls of the session were captured in the `roller.call/v1` format and saved next to it before the import, as `<session>.jsonl.calls.jsonl` beside `<session>.jsonl`:

- Roller binds each assistant reply of the selected branch to a complete Chat Completions Call by its response ID, replays the branch up to that call, and compares the messages and tool definitions with the recorded request and the reply with the recorded response.
- When every call verifies, each becomes one record in `sft_segments/` whose `target_start_index` makes only that reply the training target. `roller export --format sft` writes them to `sft_segments.jsonl`.
- Missing or ambiguous Calls, a replay that differs, or an unsupported message format or request transformation leave the session viewable without SFT, and the Viewer shows the reason. Importing again after the Calls are added or changed checks the session again.

## Uploading to Hugging Face

```bash
roller export runs/my-sessions --format hf --output my-sessions-hf
```

Besides what it replaces in every run, see [Hugging Face export](/roller/traces/trajectory-outputs/#hugging-face-export), the export of imported sessions replaces:

- the home directories of the sessions and of the exporting machine: `/Users/<name>` and `/home/<name>` become `/Users/user` and `/home/user`, also in the `-Users-<name>-` form of Claude Code project directories, with `user-2`, `user-3` for further names. A user name of four characters or more is also replaced where it stands alone;
- the account identifiers the sessions recorded;
- the global git user name and email of the exporting machine;
- the values of the credential variables in the exporting environment, those whose name ends in `key`, `token`, `secret`, `password` or `credential`.

:::warning[Not everything is replaced]
Other email addresses, repository URLs, pull request links, internal host names and secrets without a known shape stay.
:::

Before uploading:

<Steps>

1. Read `my-sessions-hf.redaction-report.json`. It lists the lines that still hold an email address, home path, private IP address, credential shape or private key, without copying their values.
2. Add rules for what remains and export again. `replace` rewrites text, `exclude` leaves files out, and `forbid` stops the export when a pattern is still present:

   ```json title="rules.json"
   {
     "replace": [
       {"pattern": "my-private-org", "with": "example-org"},
       {"pattern": "https://git\\.internal\\.example\\.com/[\\w./-]+", "with": "https://git.example.com/repo"}
     ],
     "forbid": ["internal\\.example\\.com"]
   }
   ```

   ```bash
   roller export runs/my-sessions --format hf --output my-sessions-hf --redact-rules rules.json
   ```

3. Scan the folder with a secret scanner:

   ```bash
   trufflehog filesystem my-sessions-hf
   gitleaks dir my-sessions-hf
   ```

</Steps>

The export writes a local folder only; uploading it is up to you.
