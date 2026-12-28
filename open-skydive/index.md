---
title: "Open Skydive"
slug: /
description: "Open-source AI desktop assistant for macOS, Windows and Linux. Floating capsule, Skywing companion, per-app privacy masking, local document tools, built-in offline speech, blue virtual pointer and instant Esc takeover."
mdx:
  format: mdx
---

# Open Skydive documentation

Give Open Skydive a task by voice or text across macOS, Windows and Linux. Watch the blue virtual pointer preview where it plans to click, approve key steps in the floating capsule, or press **Esc** anytime to pause, ask what happened, revise the goal or take over. Try the browser canvas offline first, or install **v0.6.7** with offline Mandarin/English speech built in.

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
<Card title="Packages & permissions (v0.6.7)" href="/open-skydive/start/packaging/" icon="list-checks">Install v0.6.7 with bundled 134 MB offline speech (plus optional 838 MB Qwen3-ASR 0.6B and 198 MB Whisper packs) on macOS, Windows or Linux (X11 & Wayland portal), use one-line scripts, Homebrew or unified idle updates, and verify SHA-256 checksums.</Card>
<Card title="Performance & duplex checks" href="/open-skydive/reference/performance/" icon="trophy">30-task public benchmark suite, duplex voice execution, Single vs Dual decision benchmarks, packaged browser trials, X11 click latency and OCR reuse timings.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites, voice replay harnesses and scripts to reproduce Chromium and desktop workflow recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation boundaries.</Card>
</Cards>

## Release news

- **[v0.6.7](/release/open-skydive-0.6.7/)** · 2026-12-28 — Stability and reliability update: distinguishes sending an action from verifying its outcome, pauses stagnant loops, rechecks Windows target windows before input, adds opt-in local recovery for paused tasks and saved task summaries, adds workflow import preview and local rehearsal with sample values, adds Portuguese to the optional Whisper pack, and fixes voice playback clearing and local document/calendar edge cases.
- **[v0.6.6](/release/open-skydive-0.6.6/)** · 2026-12-27 — Floating capsule, step progress drawer & **Skywing** companion, per-app privacy rules (**Allow / Observe only / Exclude**) with sensitive window masking, optional local document tools (Excel/CSV/Word/PPT/PDF) and calendar `.ics` / EventKit drafts, Brazilian Portuguese UI, private Unix socket / named pipe MCP auto-discovery, resumable speech downloads and unified idle updates (including authorized Ubuntu DEB upgrades).
- **[v0.6.5](/release/open-skydive-0.6.5/)** · 2026-12-24 — Point at a control while holding push-to-talk to click or drag offline, download the optional `838 MB` Qwen3-ASR 0.6B speech pack, configure Qwen Live in Settings, register bundled `--skydive-mcp` clients with `/mcp`, and use native Anthropic planning with `claude-sonnet-4-6`.
- **[v0.6.4](/release/open-skydive-0.6.4/)** · 2026-12-23 — Pause a live task, ask what happened, then review the next step on a fresh screen. This release adds Qwen Live, opt-in Windows typing recovery and Polish dictation. Both Mac installers are signed and notarized.
- **[v0.6.3](/release/open-skydive-0.6.3/)** · 2026-12-20 — Bundled 134 MB offline Mandarin/English speech in release installers, guided macOS first launch with native permission prompts, keyless real-desktop scroll trial, focus-preserving global push-to-talk, local AX reading separated from model sharing, offline 1–48 control numbers, Spanish UI, optional 198 MB Whisper Base multilingual pack, opt-in **OpenAI Realtime**, guided walkthroughs, parameterized saved workflows, 4-intent model setup with official Codex login bootstrap and a 30-task public benchmark suite.
- **[v0.6.2](/release/open-skydive-0.6.2/)** · 2026-12-19 — Choose a display or region, preview targets with the blue virtual pointer, pick **Ask every time**, **Smart** or session-only **Turbo** approvals, auto-discover local Ollama / LM Studio models, connect **Gemini Vision**, **Codex CLI** or opt-in **Gemini Live**, and enable Wayland portal annotations and local MCP auto-discovery.
- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — One-click offline demo, one-line terminal scripts, Homebrew Cask, in-app updates, and `skydive_verify`.
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — Connect DeepSeek, OpenAI or custom Responses / Chat Completions endpoints from the start screen, direct browser URLs and grouped keyboard approvals.
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — Pause or revise a target mid-command in Mandarin, improved Windows high-DPI capture and speech download mirrors.
- **[v0.4.1 Preview](/release/open-skydive-0.4.1/)** · 2026-12-16 — Single/Dual startup selection, offline practice canvas and local duplex streaming speech.
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — Added **Moon Beat** interactive studio scenes, guided offline speech pack installation and model connection testing.

## Download v0.6.7

Install **Open Skydive 0.6.7** (with the 134 MB offline Mandarin/English speech pack bundled) and click **Try the demo**, **Try on your real desktop — no account**, or **Open practice canvas**. No API key or account needed.

| Platform | Get v0.6.7 | Verification status & notes |
| --- | --- | --- |
| macOS · Apple silicon | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.pkg) | Signed and Apple notarized. See [first launch](/open-skydive/start/packaging/#macos-first-launch) for permissions. |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-windows-x64.exe) | Unsigned while SignPath certification is pending. Check the [checksum](#code-signing-policy) first, then choose **More info → Run anyway** if SmartScreen prompts. Installs for the current user; target non-elevated windows. |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive_0.6.7_amd64.deb) · [Portable](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive-linux-x64.tar.gz) | **X11** (`libX11`, `libXtst`) is the verified full desktop control path; **Wayland** defaults to XDG Desktop Portal screen sharing for annotations (and supports pointer control after verifying a global stop shortcut). |
| Browser | [Try online](pathname:///open-skydive/demo/) · [Offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive.html) | Run Moon Beat and the practice canvas directly in your browser with no desktop permissions. |

[All 0.6.7 downloads](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7) · [SHA-256 checksums](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) · [Code signing policy](/open-skydive/start/packaging/#code-signing-policy) · [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) · [Technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub repository](https://github.com/Valen-Team/open-skydive)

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

The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) before opening it.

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
