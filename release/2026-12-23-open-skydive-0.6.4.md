---
slug: open-skydive-0.6.4
title: "Open Skydive 0.6.4 — Pause a live task and review the next step"
description: "Pause a live task, ask what happened, then review the next step on a fresh screen. This release adds Qwen Live, opt-in Windows typing recovery and Polish dictation. Both Mac installers are signed and notarized."
date: 2026-12-23T06:48:28Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.4"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.4
---

## What changed

If you interrupt a live task to ask “What did you just click?”, the answer leaves the task paused. You can change the goal, stop, or continue. Before continuing, the app observes the screen again and asks you to review the next action.

- **Windows typing recovery.** Opt in when approving a single text entry. On supported controls, [Resume](/valen-skydive/start/quickstart/#recovery) checks what was typed locally. Review the missing text before it is added.
- **Voice and vision.** [Qwen Live](/valen-skydive/start/models-and-privacy/#qwen-live) supports text and microphone input, plus synthesized speech on Windows. The optional multilingual pack adds Polish dictation. You can test custom vision endpoints and choose a reasoning level for your Codex model.
- **Desktop control.** [Session-only Turbo](/valen-skydive/start/models-and-privacy/#approval) also works in Dual with a fast risk verifier. This release improves window focus, shortcut conflict handling and control targeting.

## Downloads

Both Apple silicon installers (DMG and PKG) are signed with Developer ID and notarized by Apple. The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Windows may warn or block installation. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.4/SHA256SUMS.txt) before opening it. The digest verifies file integrity only. It cannot identify the publisher.

On Linux x64, choose the Debian/Ubuntu package or the portable archive for X11. See [installation and permissions](/valen-skydive/start/packaging/) or [all release assets](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.4).
