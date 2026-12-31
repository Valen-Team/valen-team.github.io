---
slug: open-skydive-0.5.0
title: "Open Skydive 0.5.0 — Mandarin mid-command revisions, Windows DPI & focus fixes"
description: "Open Skydive 0.5.0 adds Mandarin mid-command pauses and self-corrections, hardens Windows high-DPI screenshots and input focus, adds opt-in speech download mirrors and ships bilingual 80-second product demos."
date: 2026-12-17T04:03:38Z
tags: [open-skydive]
product: Open Skydive
version: "0.5.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.5.0
---

## Highlights

- **Mandarin continuity & self-correction.** Pause mid-sentence after connectors like 「随后」 and 「然后再」, or revise a target mid-command in Mandarin without losing prior completed steps.
- **Windows input & capture hardening.** Fixed high-DPI awareness, `windowsHide` and abort handling in native Windows screen capture, improved `Control.restore` target window activation and `GetGUIThreadInfo` focus handling, and hardened subprocess environments in OCR, doctor and voice installation.
- **Opt-in speech pack mirrors.** Set `SKYDIVE_GITHUB_MIRRORS=auto` (or custom HTTPS prefixes / `SKYDIVE_VOICE_URL`) to race mirrors with per-source SHA-256 verification when GitHub downloads are slow.
- **macOS & vision coordinate fixes.** Fixed screenshot coordinate alignment and macOS work-area change handling, plus clearer Gatekeeper first-launch instructions.
- **Bilingual 80-second demos & technical report.** Added English and Chinese product demo recordings ([EN MP4](https://github.com/Valen-Team/open-skydive/releases/download/v0.5.0/open-skydive-demo-en.mp4) · [ZH MP4](https://github.com/Valen-Team/open-skydive/releases/download/v0.5.0/open-skydive-demo-zh.mp4)) and published the [Open Skydive technical report (PDF)](https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf).

## Downloads & verification

Installers for macOS (Apple silicon `.dmg` / `.pkg`), Windows x64 (`.exe`), Linux x64 (`.deb` / portable `.tar.gz`), the standalone offline HTML and `SHA256SUMS.txt` are available on the [v0.5.0 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.5.0). See [Packages & permissions](/valen-skydive/start/packaging/) for checksum verification and macOS first-launch steps.
