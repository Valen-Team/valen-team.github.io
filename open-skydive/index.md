---
title: "Open Skydive"
slug: /
description: "Control your desktop as you speak. Speak in English or Mandarin, or type a request. Speech recognition runs locally, Single or Dual vision modes plan and verify actions, and moving the pointer takes over."
mdx:
  format: mdx
---

# Open Skydive documentation

Open Skydive is an interruptible desktop agent with local streaming speech recognition, Single and Dual vision modes, local OCR and live visual guidance. Speak in English or Mandarin, or type a request: everyday shortcuts run locally without a model call, highlighted clicks wait for your approval before they land, and moving the pointer or pressing **Esc** takes over immediately.

![Navigate Chrome settings, turn on Rave mode, change two seats to three and move the mouse to take over](/img/open-skydive/open-skydive-demo-en.gif)

*Navigate Chrome settings, turn on Rave mode, change two seats to three and move the mouse to take over — [open the 32-second GIF](pathname:///img/open-skydive/open-skydive-demo-en.gif) · [download the 80-second demo with sound (MP4, 12 MB)](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.0/open-skydive-demo-en.mp4). Edited desktop footage with synthetic speech, automated approvals and a scripted poster edit.*

<Cards>
<Card title="Try online demo" href="pathname:///open-skydive/demo/" icon="zap">Open the interactive browser canvas directly — try Moon Beat poster and seat exercises with no download, account or API key.</Card>
<Card title="Quick start & voice demos" href="/open-skydive/start/quickstart/" icon="rocket">Start offline in one minute, control a browser locally, and follow the Impress, JupyterLab and Calc voice recordings.</Card>
<Card title="Models, Single/Dual & privacy" href="/open-skydive/start/models-and-privacy/" icon="bot">Connect OpenAI, DeepSeek Vision, Claude, OpenRouter, Ollama or LM Studio, choose Single or Dual mode, and build from source.</Card>
<Card title="MCP for coding agents" href="/open-skydive/start/mcp/" icon="wrench">Connect Claude Code, Codex, Cursor or OpenCode over stdio MCP for screen observation, Valen-Decision grounding, outcome verification and approved desktop actions.</Card>
<Card title="Packages & permissions (v0.6.1)" href="/open-skydive/start/packaging/" icon="list-checks">Install v0.6.1 on macOS, Windows or Linux (or via one-line terminal scripts & Homebrew), verify SHA-256 checksums, use in-app updates and set up speech mirrors.</Card>
<Card title="Performance & duplex checks" href="/open-skydive/reference/performance/" icon="trophy">Duplex voice execution, Single vs Dual decision benchmarks, packaged browser trials, X11 click latency and OCR reuse timings.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites, voice replay harnesses and scripts to reproduce Chromium and desktop workflow recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation boundaries.</Card>
</Cards>

## Release news

- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — Try the offline demo in one click, set up speech, test your mic or connect a model from **Welcome** (returning users go straight to the floating bar), install via one-line scripts or Homebrew with in-app updates, opt into macOS Accessibility control metadata in Single mode, and verify outcomes with `skydive_verify`.
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — Connect DeepSeek, OpenAI or custom Responses / Chat Completions endpoints from the start screen, open a URL directly in your browser, opt into grouped approvals for consecutive keyboard input, and harden high-DPI capture, MCP and damaged speech-pack reinstalls.
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — Pause or revise a target mid-command in Mandarin, improved Windows high-DPI screenshots and input focus, opt-in speech download mirrors and bilingual 80-second product demos.
- **[v0.4.1 Preview](/release/open-skydive-0.4.1/)** · 2026-12-16 — Choose **Single** or **Dual** execution at startup, open the offline practice canvas without an API key, and run duplex streaming speech locally.
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — Added **Moon Beat** interactive studio scenes, guided offline speech pack installation and a model connection test.

## Download v0.6.1

Install **Open Skydive 0.6.1** and click **Try the demo** — watch the canvas change colors, update its title and circle a button — or choose **Open practice canvas**. No API key or desktop permissions needed.

| Platform | Get v0.6.1 | First launch |
| --- | --- | --- |
| macOS · Apple silicon | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-mac-arm64.pkg) | Drag **Open Skydive** into **Applications**. Ad hoc signature only; follow [macOS first launch](/open-skydive/start/packaging/#macos-first-launch) if Gatekeeper blocks it. |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/Open-Skydive-0.6.1-windows-x64.exe) | Installs for the current user and launches from **Start → Open Skydive**. Unsigned; Windows may show a SmartScreen prompt. |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive_0.6.1_amd64.deb) · [Portable](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive-linux-x64.tar.gz) | Unsigned. Desktop control requires X11; use the practice canvas on Wayland. |
| Browser | [Try online](pathname:///open-skydive/demo/) · [Offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive.html) | Run Moon Beat and the practice canvas directly in your browser with no desktop permissions. |

[All 0.6.1 downloads](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1) · [SHA-256 checksums](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/SHA256SUMS.txt) · [Code signing policy](/open-skydive/start/packaging/#code-signing-policy) · [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) · [Technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub repository](https://github.com/Valen-Team/open-skydive)

One-line terminal install (verifies the release SHA-256 before installing):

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
| Duplex voice steering | First verified browser click lands before speech ends in 12/12 packaged trials (`−1,655` to `−737 ms` relative to speech end); pause or self-correct mid-command in English and Mandarin |
| Single & Dual modes | **Single** plans with one vision model; **Dual** adds independent **Valen-Decision 4B** verification for intent, target location, risk and visible results (12/12 Dual Chrome checks passed) |
| Coding agent MCP | Zero-dependency stdio server (`desktop/mcp.mjs`) for **Claude Code**, **Codex**, **Cursor** and **OpenCode** with keyless Valen-Decision `bbox` grounding and live bridge approval |
| Fast clicks & OCR reuse | Median X11 approval-to-click **59.1 → 25.9 ms** (12/12 hits); unchanged-screen OCR reuse **278.7 → 0.09 ms** (excluding capture) |
| Safety & takeover | Explicit review for clicks, typing and shortcuts; move the pointer to pause, press **Esc** once to interrupt, or **Esc** twice within 1 second to exit desktop control |

## Community & links

Join the [Valen Team Discord](https://discord.gg/TcVX8ks7bw), try the [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive), or read the [Open Skydive technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf).

Open Skydive is an independent, Apache 2.0 open-source desktop agent by [Valen Team](https://github.com/Valen-Team). Source: [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive).
