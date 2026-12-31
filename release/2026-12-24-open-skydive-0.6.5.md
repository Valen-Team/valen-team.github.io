---
slug: open-skydive-0.6.5
title: "Open Skydive 0.6.5 — Point and speak, Qwen3-ASR offline speech, bundled MCP and Anthropic Sonnet 4.6"
description: "Point at a control while holding push-to-talk to click or drag offline, download the 838 MB Qwen3-ASR 0.6B speech pack, configure Qwen Live in Settings, register bundled --skydive-mcp clients with /mcp, and use native Anthropic planning with claude-sonnet-4-6."
date: 2026-12-24T15:00:00Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.5"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5
---

## What changed

- **Point and speak & offline voice.** Point at a named control while holding global push-to-talk and say “click this” or “drag this there” without screenshots or model calls. Download the optional `838 MB` Qwen3-ASR 0.6B + Silero VAD offline speech pack (`auto/zh/en/hi/pl` with pinyin hotwords). In session-only Turbo, one completed offline voice command can send once after verifying recipient and text.
- **Settings & model updates.** Configure and test [Qwen Live](/valen-skydive/start/models-and-privacy/#qwen-live) directly in Settings with system-encrypted storage, get hardware-based local vision model recommendations, and use native Anthropic planning with `claude-sonnet-4-6`.
- **Bundled MCP & desktop workflows.** Packaged installers now include `--skydive-mcp` and `/mcp` registration for Codex and Cursor ([MCP guide](/valen-skydive/start/mcp/)), plus acknowledged OCR frame deltas (`frame_delta: true`), Wayland portal verified stop-shortcut pointer control, `/budget`, `/undo`, `/watch`, `/window`, `/handoff`, `/dictate`, `/ask`, `/rewrite`, `/app`, `/prefs`, recursive desktop grid (`show grid`), click-recorded workflow drafts and read-only step history.
- **Reliability.** Improved Mandarin and English barge-in and revision handling, macOS WeChat Qt guarded paste fallback, updater idle timeouts, and Windows Authenticode SHA-256 release verification.

## Downloads

Both Apple silicon installers (DMG and PKG) are signed with Developer ID and notarized by Apple. The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Windows may warn or block installation. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.5/SHA256SUMS.txt) before opening it. On Linux x64, choose the Debian/Ubuntu package or the portable archive for X11. See [installation and permissions](/valen-skydive/start/packaging/) or [all release assets](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.5).
