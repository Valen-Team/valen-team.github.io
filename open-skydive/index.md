---
title: "Open Skydive"
slug: /
description: "Open-source AI desktop assistant for macOS, Windows and Linux. Floating capsule, Skywing companion, per-app privacy masking, local document tools, built-in offline speech, blue virtual pointer and instant Esc takeover."
mdx:
  format: mdx
---

# Open Skydive documentation

Give Open Skydive a task by voice or text across macOS, Windows and Linux. Watch the blue virtual pointer preview where it plans to click, approve key steps in the floating capsule, or press **Esc** anytime to pause, ask what happened, revise the goal or take over. Try the browser canvas offline first, or install the latest desktop release with offline Mandarin/English speech built in.

![Open Skydive compares quotes on the left and fills in the supplier, total and reason on the right. The user approves saving a draft.](/img/open-skydive/quote-to-draft-en.gif)

*Open Skydive compares quotes on the left and fills in the supplier, total and reason on the right; you approve saving a draft — [open the GIF](pathname:///img/open-skydive/quote-to-draft-en.gif) · [watch the 64-second captioned demo (MP4)](https://github.com/Valen-Team/open-skydive/raw/main/docs/media/quote-to-draft-en.mp4).*

## Floating capsule & Skywing companion

Shrink the control bar into a compact floating capsule with live status, partial speech transcripts, inline approval cards, a step history drawer and a one-click **Stop** button—paired with the optional illustrated **Skywing** companion (light/dark themes, pointer avoidance and click-through).

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '12px'}}>
  <img src="/img/open-skydive/v066-capsule-skywing-light-en.png" alt="Light theme floating capsule and Skywing companion" />
  <img src="/img/open-skydive/v066-capsule-skywing-dark-en.png" alt="Dark theme floating capsule and Skywing companion" />
</div>

![Floating capsule states: Listening, Running, Needs approval and Done](/img/open-skydive/v066-capsule-states-en.png)

![Skywing companion live states: Idle, Listening, Thinking, Acting, Waiting, Done and Sleeping](/img/open-skydive/v066-skywing-states-en.png)

<Cards>
<Card title="Try online demo" href="pathname:///open-skydive/demo/" icon="zap">Open the interactive browser canvas directly — try Moon Beat poster and seat exercises with no download, account or API key.</Card>
<Card title="Quick start & voice demos" href="/open-skydive/start/quickstart/" icon="rocket">Try the offline canvas, keyless desktop trial, floating capsule, one-shot guidance, local document tools and voice demos.</Card>
<Card title="Models, Single/Dual & privacy" href="/open-skydive/start/models-and-privacy/" icon="bot">Connect a local or cloud model, configure per-app Allow/Observe/Exclude privacy rules and window masking, and compare approval tiers.</Card>
<Card title="MCP for coding agents" href="/open-skydive/start/mcp/" icon="wrench">Connect Claude Code, Codex, Cursor or OpenCode over stdio MCP with private Unix socket / named pipe auto-discovery, Valen-Decision grounding and approved desktop actions.</Card>
<Card title="Packages & permissions" href="/open-skydive/start/packaging/" icon="list-checks">Install with bundled 134 MB offline speech (plus optional 838 MB Qwen3-ASR 0.6B and 198 MB Whisper packs) on macOS, Windows or Linux (X11 & Wayland portal), use one-line scripts, Homebrew or unified idle updates, and verify SHA-256 checksums.</Card>
<Card title="Performance & duplex checks" href="/open-skydive/reference/performance/" icon="trophy">30-task public benchmark suite, duplex voice execution, Single vs Dual decision benchmarks, packaged browser trials, X11 click latency and OCR reuse timings.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites, voice replay harnesses and scripts to reproduce Chromium and desktop workflow recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation boundaries.</Card>
</Cards>

## Recent releases

<RecentReleases product="Open Skydive" limit={3} />

## Download

<OpenSkydiveDownloads />

One-line terminal install (fetches the latest release by default and verifies its SHA-256 checksum before installing):

```sh
# macOS (Apple silicon) or Linux (x64)
curl -fsSL https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.sh | sh

# macOS with Homebrew
brew tap valen-team/skydive https://github.com/Valen-Team/open-skydive
brew install --cask valen-team/skydive/open-skydive
```

```powershell
# Windows (64-bit PowerShell)
irm https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.ps1 | iex
```

### Code signing policy {#code-signing-policy}

The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/latest/download/SHA256SUMS.txt) before opening it.

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Release installers are built from the public [GitHub Actions workflow](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml).

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** Open Skydive collects no telemetry and will not transfer any information to other networked systems unless specifically requested by the user. See the [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) for mode-by-mode network transfers and third-party model providers.

## Highlights

| Area | Measurement / capability |
| --- | --- |
| Floating capsule, guidance & Skywing | Compact floating capsule with live status, reply bubbles, inline approvals, step history drawer and **One-shot guide**; optional **Skywing** companion (light/dark themes, pointer avoidance, click-through); English, Simplified Chinese, Spanish and Brazilian Portuguese UI |
| Per-app privacy & local document tools | Set apps to **Allow**, **Observe only** or **Exclude** (masks window pixels and blocks AX/OCR/selection/Live/MCP); optional isolated Python runtime edits Excel, CSV, Word, PowerPoint and PDF locally with preview & save-as-copy; calendar/reminder drafts export to `.ics` or macOS EventKit |
| Bundled offline speech & languages | Release installers bundle the `134 MB` Apache-2.0 Mandarin/English streaming Zipformer pack; optional `838 MB` Apache-2.0 Qwen3-ASR 0.6B + Silero VAD (`auto/zh/en/hi/pl` with pinyin hotwords) and `198 MB` MIT Whisper Base + Silero VAD (`bn/hi/pl/pt/auto`) packs support resumable downloads and offline import |
| Duplex voice steering | First verified browser click lands before speech ends in 12/12 packaged trials (`−1,655` to `−737 ms` relative to speech end); pause, ask or self-correct mid-command; opt-in focus-preserving global push-to-talk and **Gemini Live** / **OpenAI Realtime** / **Qwen Live** cloud voice |
| Single & Dual modes | **Single** plans with one vision model; **Dual** adds independent **Valen-Decision 4B** verification for intent, target location, risk and visible results (12/12 Dual Chrome checks passed) |
| Offline controls, point-and-speak & workflows | Keyless real-desktop scroll trial; **Point and speak**; offline 1–48 control numbering (`CommandOrControl+Shift+G`) and recursive grid (`show grid`); parameterized saved workflows (`{{param}}`) and quick actions; `/budget`, `/undo`, `/watch`, `/window`, `/handoff`, `/dictate`, `/ask`, `/rewrite`, `/app`, `/prefs`; 30/30 passing on the provenance-separated benchmark suite |
| Private IPC MCP for coding agents | Bundled bridge-only `--skydive-mcp` launcher and `/mcp` registration (Codex / Cursor) plus source `desktop/mcp.mjs` for **Claude Code**, **Codex**, **Cursor** and **OpenCode**; local auto-discovery defaults to a user-private Unix socket or named pipe with zero TCP ports |
| Fast clicks, OCR reuse & takeover | Median X11 approval-to-click **59.1 → 25.9 ms** (12/12 hits); unchanged-screen OCR reuse **278.7 → 0.09 ms** (excluding capture); blue overlay pointer with **Ask every time**, **Smart** and session-only **Turbo** tiers; press **Esc** to interrupt or **Esc × 2** to exit |

## Community & links

Join the [Valen Team Discord](https://discord.gg/TcVX8ks7bw), try the [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive), or read the [Open Skydive technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf).

Open Skydive is an independent, Apache 2.0 open-source desktop agent by [Valen Team](https://github.com/Valen-Team). Source: [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive).
