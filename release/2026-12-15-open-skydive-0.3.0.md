---
slug: open-skydive-0.3.0
title: "Open Skydive 0.3.0 — Faster local actions on Mac, Windows and Linux"
description: "Open Skydive 0.3.0 ships desktop packages for macOS, Windows and Linux, cuts X11 approval-to-click latency by 83%, adds local shortcuts and a warm speech recognizer pool."
date: 2026-12-15T07:58:27Z
tags: [open-skydive]
product: Open Skydive
version: "0.3.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0
---

## Highlights

- **Cross-platform desktop installers.** Prebuilt packages for Apple silicon macOS (`.dmg` and `.pkg`), Windows x64 (`.exe`) and Linux x64 (`.deb` and portable `.tar.gz`), plus the standalone offline browser practice canvas (`open-skydive.html`). See [Packages & permissions](/valen-skydive/start/packaging/).
- **Faster local X11 clicks.** Direct pointer movement for ordinary targets cut median approval-to-click time on isolated Linux X11 from 352.3 ms in v0.2.0 to 58.8 ms in v0.3.0 (12/12 hits), while keeping pointer verification and human takeover intact. See [Performance checks](/valen-skydive/reference/performance/).
- **Local shortcuts & follow-up scroll.** Exact desktop commands such as `scroll down`, `new tab`, `find on page` and `next tab` run locally without a model call, with a 15-second `a little more` scroll follow-up.
- **Warm local speech pool.** Keeping the optional Sherpa ONNX speech model resident in memory for up to 45 seconds after muting reduced reopen readiness from 4,282 ms to under 1 ms in the Debian build.

## Desktop workflow demos

- **Change a workshop booking (26 s)**: [English](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-en.mp4) · [Chinese](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-zh.mp4) · [Full desktop capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-full.mp4)
- **Compare four suppliers (25 s)**: [English](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-en.mp4) · [Chinese](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-zh.mp4) · [Full desktop capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-full.mp4)

## Downloads & verification

Fetch the installer and matching `.sha256` file from the [v0.3.0 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0), or run from source:

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci && npx install-electron && npm start
```
