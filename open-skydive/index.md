---
title: "Open Skydive"
slug: /
description: "Steer your real desktop by voice or text, with human control at every critical step. Local speech recognition, blue virtual pointer aiming, evidence-checked approvals and instant takeover."
mdx:
  format: mdx
---

# Open Skydive documentation

Open Skydive is an interruptible desktop agent with bundled local streaming speech recognition (plus an optional multilingual Whisper pack and Spanish UI), a blue virtual pointer overlay, Single and Dual vision modes, three-tier evidence-checked approvals, offline control numbers, guided walkthroughs and saved workflows. Speak or type a request: everyday shortcuts run locally without a model call, **Smart** mode executes verified low-risk steps automatically while holding critical actions for your confirmation, and pressing **Esc** (or moving the mouse when **Move mouse to take over** is enabled) interrupts immediately.

![Navigate Chrome settings, turn on Rave mode, change two seats to three and move the mouse to take over](/img/open-skydive/open-skydive-demo-en.gif)

*Navigate Chrome settings, turn on Rave mode, change two seats to three and move the mouse to take over — [open the 32-second GIF](pathname:///img/open-skydive/open-skydive-demo-en.gif) · [download the 80-second demo with sound (MP4, 12 MB)](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.0/open-skydive-demo-en.mp4). Edited desktop footage with synthetic speech, automated approvals and a scripted poster edit.*

<Cards>
<Card title="Try online demo" href="pathname:///open-skydive/demo/" icon="zap">Open the interactive browser canvas directly — try Moon Beat poster and seat exercises with no download, account or API key.</Card>
<Card title="Quick start & voice demos" href="/open-skydive/start/quickstart/" icon="rocket">Start offline in one minute, run a keyless desktop scroll trial, use offline 1–48 control numbers, guided walkthroughs, saved workflows and voice demos.</Card>
<Card title="Models, Single/Dual & privacy" href="/open-skydive/start/models-and-privacy/" icon="bot">Connect via 4-intent setup (ChatGPT/Codex, OpenAI, DeepSeek, Gemini 4 / helium, Claude, OpenRouter, NVIDIA NIM, local Ollama/LM Studio), opt into Gemini Live or OpenAI Realtime, and pick an approval tier.</Card>
<Card title="MCP for coding agents" href="/open-skydive/start/mcp/" icon="wrench">Connect Claude Code, Codex, Cursor or OpenCode over stdio MCP with opt-in local bridge auto-discovery, `--status` / `--print-config`, Valen-Decision grounding and approved desktop actions.</Card>
<Card title="Packages & permissions (v0.6.3)" href="/open-skydive/start/packaging/" icon="list-checks">Install v0.6.3 with bundled 134 MB offline speech on macOS, Windows or Linux (X11 & Wayland portal), use one-line scripts, Homebrew or in-app updates, and verify SHA-256 checksums.</Card>
<Card title="Performance & duplex checks" href="/open-skydive/reference/performance/" icon="trophy">30-task public benchmark suite, duplex voice execution, Single vs Dual decision benchmarks, packaged browser trials, X11 click latency and OCR reuse timings.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites, voice replay harnesses and scripts to reproduce Chromium and desktop workflow recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation boundaries.</Card>
</Cards>

## Release news

- **[v0.6.3](/release/open-skydive-0.6.3/)** · 2026-12-20 — Bundled 134 MB offline Mandarin/English speech in release installers, guided macOS first launch with native permission prompts and per-permission reauthorization, keyless real-desktop scroll trial, focus-preserving global push-to-talk, local AX reading separated from model sharing (macOS AX / Windows UIA / Linux AT-SPI), offline 1–48 control numbers, Spanish UI, optional 198 MB Whisper Base + Silero VAD multilingual pack, opt-in **OpenAI Realtime**, guided walkthroughs, parameterized saved workflows, experimental background search, 4-intent model setup with official Codex login bootstrap, NVIDIA NIM preset, Gemini 4 / `gemini-helium` default with low/minimal thinking levels, low-effort OpenAI defaults and a 30-task public benchmark suite.
- **[v0.6.2](/release/open-skydive-0.6.2/)** · 2026-12-19 — Choose a display or region, preview targets with the blue virtual pointer, pick **Ask every time**, **Smart** or session-only **Turbo** approvals, auto-discover local Ollama / LM Studio models, connect **Gemini Vision**, **Codex CLI** or opt-in **Gemini Live**, use speech warmup, offline TTS, tray & push-to-talk, Wayland portal annotations and opt-in local MCP auto-discovery.
- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — Try the offline demo in one click, set up speech, test your mic or connect a model from **Welcome** (returning users go straight to the floating bar), install via one-line scripts or Homebrew with in-app updates, opt into macOS Accessibility control metadata in Single mode, and verify outcomes with `skydive_verify`.
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — Connect DeepSeek, OpenAI or custom Responses / Chat Completions endpoints from the start screen, open a URL directly in your browser, opt into grouped approvals for consecutive keyboard input, and harden high-DPI capture, MCP and damaged speech-pack reinstalls.
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — Pause or revise a target mid-command in Mandarin, improved Windows high-DPI screenshots and input focus, opt-in speech download mirrors and bilingual 80-second product demos.
- **[v0.4.1 Preview](/release/open-skydive-0.4.1/)** · 2026-12-16 — Choose **Single** or **Dual** execution at startup, open the offline practice canvas without an API key, and run duplex streaming speech locally.
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — Added **Moon Beat** interactive studio scenes, guided offline speech pack installation and a model connection test.

## Download v0.6.3

Install **Open Skydive 0.6.3** (with the 134 MB offline Mandarin/English speech pack bundled) and click **Try the demo**, **Try on your real desktop — no account**, or **Open practice canvas**. No API key or account needed.

| Platform | Get v0.6.3 | Verification status & notes |
| --- | --- | --- |
| macOS · Apple silicon | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/Open-Skydive-0.6.3-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/Open-Skydive-0.6.3-mac-arm64.pkg) | Drag **Open Skydive** into **Applications**. Unnotarized ad hoc build; follow [macOS first launch](/open-skydive/start/packaging/#macos-first-launch) if Gatekeeper blocks it. Guided first launch requests Accessibility and Screen Recording permissions natively with per-permission reauthorization; local AX reading is separated from optional **Single** vision model AX sharing. |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/Open-Skydive-0.6.3-windows-x64.exe) | Installs for the current user and launches from **Start → Open Skydive**. Unsigned installer may show SmartScreen. Target non-elevated windows. Includes read-only Windows UIA control collector (physical Windows host verification pending). |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/open-skydive_0.6.3_amd64.deb) · [Portable](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/open-skydive-linux-x64.tar.gz) | Unsigned. **X11** (`libX11`, `libXtst`) is the verified full desktop control path; **Wayland** defaults to XDG Desktop Portal screen sharing for annotations. Includes read-only Linux AT-SPI wiring (physical Linux host verification pending). |
| Browser | [Try online](pathname:///open-skydive/demo/) · [Offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/open-skydive.html) | Run Moon Beat and the practice canvas directly in your browser with no desktop permissions. |

[All 0.6.3 downloads](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.3) · [SHA-256 checksums](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.3/SHA256SUMS.txt) · [Code signing policy](/open-skydive/start/packaging/#code-signing-policy) · [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) · [Technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub repository](https://github.com/Valen-Team/open-skydive)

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

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Release installers are built from the public [GitHub Actions workflow](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml).

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** Open Skydive collects no telemetry and will not transfer any information to other networked systems unless specifically requested by the user. See the [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) for mode-by-mode network transfers and third-party model providers.

## Highlights

| Area | Measurement / capability |
| --- | --- |
| Bundled offline speech & languages | Release installers bundle the `134 MB` Apache-2.0 Mandarin/English streaming Zipformer pack; an optional `198 MB` MIT Whisper Base + Silero VAD pack adds offline Bengali (`বাংলা`), Hindi (`हिन्दी`) and multilingual auto-detect; UI and local commands support English, Chinese and Spanish |
| Duplex voice steering | First verified browser click lands before speech ends in 12/12 packaged trials (`−1,655` to `−737 ms` relative to speech end); pause or self-correct mid-command; opt-in focus-preserving global push-to-talk and **Gemini Live** / **OpenAI Realtime** cloud voice |
| Single & Dual modes | **Single** plans with one vision model; **Dual** adds independent **Valen-Decision 4B** verification for intent, target location, risk and visible results (12/12 Dual Chrome checks passed) |
| Offline controls, walkthroughs & workflows | Keyless real-desktop scroll trial with zero-input preview; offline 1–48 control numbering (`CommandOrControl+Shift+G`) with duplicate-name disambiguation; step-by-step **Guide only** walkthroughs; parameterized saved workflows (`{{param}}`) with semantic target verification; 30/30 passing on the provenance-separated benchmark suite (up from 16/30 in v0.6.2) |
| Coding agent MCP | Zero-dependency stdio server (`desktop/mcp.mjs`) for **Claude Code**, **Codex**, **Cursor** and **OpenCode** with `--status`, `--print-config`, opt-in local bridge auto-discovery (`bridge.json`), keyless Valen-Decision `bbox` grounding and live bridge approval |
| Fast clicks & OCR reuse | Median X11 approval-to-click **59.1 → 25.9 ms** (12/12 hits); unchanged-screen OCR reuse **278.7 → 0.09 ms** (excluding capture) |
| Blue pointer, approvals & takeover | Blue overlay pointer previews targets and borrows/returns the system cursor on click; choose **Ask every time**, **Smart** or session-only **Turbo** (all guarded by a hard safety floor); press **Esc** once to interrupt, **Esc** twice within 1 second to exit desktop control, or enable **Move mouse to take over** |

## Community & links

Join the [Valen Team Discord](https://discord.gg/TcVX8ks7bw), try the [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive), or read the [Open Skydive technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf).

Open Skydive is an independent, Apache 2.0 open-source desktop agent by [Valen Team](https://github.com/Valen-Team). Source: [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive).
