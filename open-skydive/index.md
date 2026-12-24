---
title: "Open Skydive"
slug: /
description: "Steer your real desktop by voice or text, with human control at every critical step. Local speech recognition, blue virtual pointer aiming, evidence-checked approvals and instant takeover."
mdx:
  format: mdx
---

# Open Skydive documentation

Give Open Skydive a task by voice or text. The blue pointer shows where it plans to click. Press **Esc** to interrupt. During a live task you can ask what happened, revise the goal or review the next action on a fresh screen. Try the canvas offline first, then choose which part of your desktop to share.

![Open Skydive compares quotes on the left and fills in the supplier, total and reason on the right. The user approves saving a draft.](/img/open-skydive/quote-to-draft-en.gif)

*Open Skydive compares quotes on the left and fills in the supplier, total and reason on the right; you approve saving a draft — [open the GIF](pathname:///img/open-skydive/quote-to-draft-en.gif) · [watch the 64-second captioned demo (MP4)](https://github.com/Valen-Team/open-skydive/raw/main/docs/media/quote-to-draft-en.mp4).*

<Cards>
<Card title="Try online demo" href="pathname:///open-skydive/demo/" icon="zap">Open the interactive browser canvas directly — try Moon Beat poster and seat exercises with no download, account or API key.</Card>
<Card title="Quick start & voice demos" href="/open-skydive/start/quickstart/" icon="rocket">Try the offline canvas and keyless desktop trial, then practice interrupting a task and recovering text on Windows.</Card>
<Card title="Models, Single/Dual & privacy" href="/open-skydive/start/models-and-privacy/" icon="bot">Connect a local or cloud model. Compare approval modes and see what Gemini Live, OpenAI Realtime and Qwen Live receive.</Card>
<Card title="MCP for coding agents" href="/open-skydive/start/mcp/" icon="wrench">Connect Claude Code, Codex, Cursor or OpenCode over stdio MCP with opt-in local bridge auto-discovery, `--status` / `--print-config`, Valen-Decision grounding and approved desktop actions.</Card>
<Card title="Packages & permissions (v0.6.5)" href="/open-skydive/start/packaging/" icon="list-checks">Install v0.6.5 with bundled 134 MB offline speech (plus optional 838 MB Qwen3-ASR 0.6B and 198 MB Whisper packs) on macOS, Windows or Linux (X11 & Wayland portal), use one-line scripts, Homebrew or in-app updates, and verify SHA-256 checksums.</Card>
<Card title="Performance & duplex checks" href="/open-skydive/reference/performance/" icon="trophy">30-task public benchmark suite, duplex voice execution, Single vs Dual decision benchmarks, packaged browser trials, X11 click latency and OCR reuse timings.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites, voice replay harnesses and scripts to reproduce Chromium and desktop workflow recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation boundaries.</Card>
</Cards>

## Release news

- **[v0.6.5](/release/open-skydive-0.6.5/)** · 2026-12-24 — Point at a control while holding push-to-talk to click or drag offline, download the optional `838 MB` Qwen3-ASR 0.6B speech pack, configure Qwen Live in Settings, register bundled `--skydive-mcp` clients with `/mcp`, and use native Anthropic planning with `claude-sonnet-4-6`.
- **[v0.6.4](/release/open-skydive-0.6.4/)** · 2026-12-23 — Pause a live task, ask what happened, then review the next step on a fresh screen. This release adds Qwen Live, opt-in Windows typing recovery and Polish dictation. Both Mac installers are signed and notarized.
- **[v0.6.3](/release/open-skydive-0.6.3/)** · 2026-12-20 — Bundled 134 MB offline Mandarin/English speech in release installers, guided macOS first launch with native permission prompts and per-permission reauthorization, keyless real-desktop scroll trial, focus-preserving global push-to-talk, local AX reading separated from model sharing (macOS AX / Windows UIA / Linux AT-SPI), offline 1–48 control numbers, Spanish UI, optional 198 MB Whisper Base + Silero VAD multilingual pack, opt-in **OpenAI Realtime**, guided walkthroughs, parameterized saved workflows, experimental background search, 4-intent model setup with official Codex login bootstrap, NVIDIA NIM preset, Gemini 4 / `gemini-helium` default with low/minimal thinking levels, low-effort OpenAI defaults and a 30-task public benchmark suite.
- **[v0.6.2](/release/open-skydive-0.6.2/)** · 2026-12-19 — Choose a display or region, preview targets with the blue virtual pointer, pick **Ask every time**, **Smart** or session-only **Turbo** approvals, auto-discover local Ollama / LM Studio models, connect **Gemini Vision**, **Codex CLI** or opt-in **Gemini Live**, use speech warmup, offline TTS, tray & push-to-talk, Wayland portal annotations and opt-in local MCP auto-discovery.
- **[v0.6.1](/release/open-skydive-0.6.1/)** · 2026-12-18 — Try the offline demo in one click, set up speech, test your mic or connect a model from **Welcome** (returning users go straight to the floating bar), install via one-line scripts or Homebrew with in-app updates, opt into macOS Accessibility control metadata in Single mode, and verify outcomes with `skydive_verify`.
- **[v0.6.0](/release/open-skydive-0.6.0/)** · 2026-12-17 — Connect DeepSeek, OpenAI or custom Responses / Chat Completions endpoints from the start screen, open a URL directly in your browser, opt into grouped approvals for consecutive keyboard input, and harden high-DPI capture, MCP and damaged speech-pack reinstalls.
- **[v0.5.0](/release/open-skydive-0.5.0/)** · 2026-12-17 — Pause or revise a target mid-command in Mandarin, improved Windows high-DPI screenshots and input focus, opt-in speech download mirrors and bilingual 80-second product demos.
- **[v0.4.1 Preview](/release/open-skydive-0.4.1/)** · 2026-12-16 — Choose **Single** or **Dual** execution at startup, open the offline practice canvas without an API key, and run duplex streaming speech locally.
- **[v0.4.0](/release/open-skydive-0.4.0/)** · 2026-12-15 — Added **Moon Beat** interactive studio scenes, guided offline speech pack installation and a model connection test.

## Download v0.6.5

Install **Open Skydive 0.6.5** (with the 134 MB offline Mandarin/English speech pack bundled) and click **Try the demo**, **Try on your real desktop — no account**, or **Open practice canvas**. No API key or account needed.

| Platform | Get v0.6.5 | Verification status & notes |
| --- | --- | --- |
| macOS · Apple silicon | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-mac-arm64.pkg) | Both Apple silicon installers (DMG and PKG) are signed with Developer ID and notarized by Apple. See [first launch](/open-skydive/start/packaging/#macos-first-launch) for permissions. |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/Open-Skydive-0.6.5-windows-x64.exe) | Unsigned. Check the [checksum](#code-signing-policy) before opening. Install for the current user and control non-elevated windows. |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive_0.6.5_amd64.deb) · [Portable](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive-linux-x64.tar.gz) | Unsigned. **X11** (`libX11`, `libXtst`) is the verified full desktop control path; **Wayland** defaults to XDG Desktop Portal screen sharing for annotations (and supports pointer control after verifying a global stop shortcut). |
| Browser | [Try online](pathname:///open-skydive/demo/) · [Offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/open-skydive.html) | Run Moon Beat and the practice canvas directly in your browser with no desktop permissions. |

[All 0.6.5 downloads](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5) · [SHA-256 checksums](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt) · [Code signing policy](/open-skydive/start/packaging/#code-signing-policy) · [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) · [Technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf) · [GitHub repository](https://github.com/Valen-Team/open-skydive)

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

The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Windows may warn or block installation. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt) before opening it. The digest verifies file integrity only. It cannot identify the publisher.

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Release installers are built from the public [GitHub Actions workflow](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml).

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** Open Skydive collects no telemetry and will not transfer any information to other networked systems unless specifically requested by the user. See the [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy) for mode-by-mode network transfers and third-party model providers.

## Highlights

| Area | Measurement / capability |
| --- | --- |
| Bundled offline speech & languages | Release installers bundle the `134 MB` Apache-2.0 Mandarin/English streaming Zipformer pack; optional `838 MB` Apache-2.0 Qwen3-ASR 0.6B + Silero VAD (`auto/zh/en/hi/pl` with pinyin hotwords) and `198 MB` MIT Whisper Base + Silero VAD (`bn/hi/pl/auto`) packs download on demand; UI and local commands support English, Chinese and Spanish |
| Duplex voice steering | First verified browser click lands before speech ends in 12/12 packaged trials (`−1,655` to `−737 ms` relative to speech end); pause or self-correct mid-command; opt-in focus-preserving global push-to-talk and **Gemini Live** / **OpenAI Realtime** / **Qwen Live** cloud voice |
| Single & Dual modes | **Single** plans with one vision model; **Dual** adds independent **Valen-Decision 4B** verification for intent, target location, risk and visible results (12/12 Dual Chrome checks passed) |
| Offline controls, point-and-speak & workflows | Keyless real-desktop scroll trial; **Point and speak** (point at a named control while holding global push-to-talk to click or drag offline); offline 1–48 control numbering (`CommandOrControl+Shift+G`) and recursive grid (`show grid`); click-recorded and parameterized saved workflows (`{{param}}`); `/budget`, `/undo`, `/watch`, `/window`, `/handoff`, `/dictate`, `/ask`, `/rewrite`, `/app`, `/prefs`; 30/30 passing on the provenance-separated benchmark suite |
| Coding agent MCP | Bundled bridge-only `--skydive-mcp` launcher and `/mcp` client registration (Codex / Cursor) in v0.6.5+ installers, plus source `desktop/mcp.mjs` for **Claude Code**, **Codex**, **Cursor** and **OpenCode** with `--status`, `--print-config`, `frame_delta`, keyless Valen-Decision `bbox` grounding and live bridge approval |
| Fast clicks & OCR reuse | Median X11 approval-to-click **59.1 → 25.9 ms** (12/12 hits); unchanged-screen OCR reuse **278.7 → 0.09 ms** (excluding capture) |
| Blue pointer, approvals & takeover | Blue overlay pointer previews targets and borrows/returns the system cursor on click; choose **Ask every time**, **Smart** or session-only **Turbo** (all guarded by a hard safety floor); press **Esc** once to interrupt, **Esc** twice within 1 second to exit desktop control, or enable **Move mouse to take over** |

## Community & links

Join the [Valen Team Discord](https://discord.gg/TcVX8ks7bw), try the [Hugging Face Space](https://huggingface.co/spaces/Valen-Team/Open-Skydive), or read the [Open Skydive technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf).

Open Skydive is an independent, Apache 2.0 open-source desktop agent by [Valen Team](https://github.com/Valen-Team). Source: [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive).
