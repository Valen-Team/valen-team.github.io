---
slug: introducing-open-skydive
title: "Introducing Open Skydive: an interruptible desktop agent with speech, OCR and visual guidance"
description: "Steer your desktop by voice or text, run everyday shortcuts locally, review highlighted clicks before they land, and move the pointer to take over."
authors: [valen]
tags: [agents, release]
image: /img/valen-skydive/chromium-search.gif
release: open-skydive-0.3.0
---

**Open Skydive** is now open source alongside Valen-Decision and Roller. It lets you find, highlight and fill in what is on your screen by voice or text—with everyday shortcuts running locally, explicit click review before actions land, and instant human takeover whenever you move the mouse.

<!-- truncate -->

![Find “Sunset Ridge” in Chromium and circle the 17:40 meeting time](/img/valen-skydive/chromium-search.gif)

## Why we built it

Desktop agents feel trustworthy when they stay fast, transparent and interruptible:

- **Local first for common actions.** Exact commands like `scroll down`, `a little more`, `find on page`, `next tab` and `mark 500,500` execute locally without a model call. With Tesseract on PATH, explicit quoted labels such as `circle "Save note"` also run locally.
- **Visual guidance and explicit approval.** A click-through overlay highlights targets before acting. **Guide only** mode lets you annotate windows without sending input. Typing, shortcuts, drags and OCR clicks always ask for review first, and OCR clicks re-verify the label after moving the pointer.
- **Instant takeover.** Move the pointer during execution or click outside the control bar during review to pause; press **Esc** twice within one second to leave desktop control.
- **Choice of models, explicit privacy.** Stay offline with **Local commands** (and optional local Sherpa ONNX speech recognition), or connect **Gemini Live**, **DeepSeek Vision**, **DeepSeek Flash** (local OCR + text) or OpenAI-compatible endpoints. Each mode states exactly what data leaves your machine.

## Measured latency

- **Fast local clicks:** median approval-to-click time on isolated Linux X11 dropped from **352.3 ms** (v0.2.0) to **58.8 ms** (v0.3.0) and **25.9 ms** (0.4.0 preview), with 12/12 accuracy.
- **Unchanged screen OCR reuse:** repeated reads of an identical screen take **0.09 ms** instead of **278.7 ms** (excluding capture).
- **OCR + text vs. screenshot vision:** on a labeled button fixture, local Tesseract + `deepseek-v4.1-flash` reached a **594 ms** median time to action (5/5 hits) compared with **2,328.5 ms** (4/5 hits) for direct screenshot pixels.

## Get started

- Read the [Open Skydive documentation](/valen-skydive/)
- Download [v0.3.0 installers](/valen-skydive/start/packaging/) for macOS, Windows and Linux, or try the offline browser practice canvas
- Explore the [GitHub repository](https://github.com/Valen-Team/open-skydive)
