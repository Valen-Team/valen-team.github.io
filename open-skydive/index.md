---
title: "Open Skydive"
slug: /
description: "Find, highlight and fill in what's on your screen by voice or text. Everyday shortcuts run locally, clicks are reviewed before they land, and moving the pointer takes over."
mdx:
  format: mdx
---

# Open Skydive documentation

Open Skydive is an interruptible desktop agent with local speech recognition, local OCR and visual guidance. Everyday desktop shortcuts run locally without a model call. When a task touches your desktop, you review highlighted clicks and typing before they run, and you can move the pointer at any time to take over.

![Find “Sunset Ridge” in Chromium and circle the 17:40 meeting time](/img/open-skydive/chromium-search.gif)

*Find “Sunset Ridge” in Chromium and circle the 17:40 meeting time — [watch at 1× (10 s)](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/chromium-search.mp4). Local commands · Two approvals · No model calls.*

<Cards>
<Card title="Try online demo" href="pathname:///open-skydive/demo/" icon="zap">Open the interactive browser canvas directly — click Run demo with no download, account or API key.</Card>
<Card title="Quick start & shortcuts" href="/open-skydive/start/quickstart/" icon="rocket">Try the browser canvas, desktop annotation, local shortcuts and voice input.</Card>
<Card title="Models, privacy & build" href="/open-skydive/start/models-and-privacy/" icon="bot">Connect Gemini Live, DeepSeek or OpenAI-compatible models, review what data is sent, or build from source.</Card>
<Card title="Packages & permissions" href="/open-skydive/start/packaging/" icon="list-checks">Install v0.3.0 on macOS, Windows or Linux, verify SHA-256 checksums and configure OS permissions.</Card>
<Card title="Performance checks" href="/open-skydive/reference/performance/" icon="trophy">Measured X11 click latency, OCR reuse timings, local speech endpoints and reproduction steps.</Card>
<Card title="Testing & demos" href="/open-skydive/reference/testing/" icon="database">Automated test suites and scripts to reproduce the desktop and browser recordings.</Card>
<Card title="Evidence & design" href="/open-skydive/reference/observations/" icon="book-open">Observable behavior targets, REA artifact inspection records and implementation scope.</Card>
</Cards>

## Download v0.3.0

The offline browser canvas and source tree preview **0.4.0** (adding **Run demo** and two new provider options). Published **v0.3.0** desktop installers include the Electron runtime, native input driver and speech runtime; local text commands need no account or API key.

| Platform | Get v0.3.0 | What to expect |
| --- | --- | --- |
| macOS · Apple silicon | [DMG](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-mac-arm64.dmg) · [PKG](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-mac-arm64.pkg) | Drag the app into Applications or use the package installer. Ad hoc app signature only; no Apple notarization. |
| Windows · x64 | [EXE](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/Open-Skydive-0.3.0-windows-x64.exe) | Installs for the current user. Unsigned. Archive and simulated input checked; live installation and control remain untested. |
| Linux · x64 | [Debian / Ubuntu](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/open-skydive_0.3.0_amd64.deb) · [Portable](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/open-skydive-linux-x64.tar.gz) | Unsigned. Use X11 for desktop control. On Wayland, use the practice canvas. |
| Browser | [Try online](pathname:///open-skydive/demo/) · [Offline HTML](https://github.com/Valen-Team/open-skydive/blob/main/docs/open-skydive.html) | Run directly in your browser (or download the standalone HTML) to try commands on a practice poster without desktop permissions. |

[SHA-256 checksums](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/SHA256SUMS.txt) · [All releases](https://github.com/Valen-Team/open-skydive/releases) · [GitHub repository](https://github.com/Valen-Team/open-skydive)

## Highlights

| Area | Measurement / capability |
| --- | --- |
| Fast clicks | Median approval to click **59.1 → 25.9 ms** on isolated Linux X11, 12/12 correct in both runs |
| Unchanged screen OCR | Fresh read **278.7 ms**, exact-match reuse **0.09 ms** (excluding capture) |
| Local shortcuts | `scroll down`, `a little more`, `find on page`, `next tab` run locally without a model call |
| Safety & takeover | Explicit review for clicks, typing and shortcuts; move the pointer or press **Esc** twice within 1 second to stop |

Source: [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive).
