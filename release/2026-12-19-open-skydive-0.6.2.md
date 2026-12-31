---
slug: open-skydive-0.6.2
title: "Open Skydive 0.6.2 — Blue virtual pointer, three-tier approvals, local model discovery, Codex CLI, Gemini Vision & Live, and MCP auto-discovery"
description: "Open Skydive 0.6.2 adds multi-display and region sharing with a blue virtual pointer, Ask every time / Smart / session-only Turbo approvals, Ollama & LM Studio loopback discovery, Gemini Vision, Codex CLI planning, speech warmup, offline TTS, opt-in Gemini Live, tray & push-to-talk, Wayland portal annotations, and opt-in local MCP auto-discovery."
date: 2026-12-19T10:31:44Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.2"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.2
---

## Highlights

- **Multi-display sharing & blue virtual pointer.** Choose a display or crop a working area around the target app. A blue pointer on a transparent overlay previews targets while you keep control of your mouse; on macOS, Windows and X11, clicks briefly borrow the system cursor and return it only if you haven't taken over, dodge the floating panel (`movePanel`), and stop safely if a tracked window moves outside the shared area.
- **Three-tier approval policy & safety floor.** Choose **Ask every time** (`always`), **Smart (Recommended)** (`smart`, runs verified low-risk steps automatically; Dual automatic clicks also require an independent unmarked-frame location match and low-risk verdict, with separate verification for typing), or session-only **Turbo** (`turbo`, Single only, allowing ordinary single-line message sends on typed requests). All three tiers require confirmation for voice message sends, bulk or secret-bearing drafts, deletions, payments, publishing, granting access, terminal commands, sensitive fields, dangerous shortcuts and multiline text. Streaming AX in Single mode now follows the active approval tier for verified low-risk AX clicks.
- **Local model discovery, Gemini Vision & Codex CLI.** Scan `127.0.0.1:11434` (Ollama) and `127.0.0.1:1234` (LM Studio) with a built-in blue-square vision probe, check key prefixes locally before testing shared prefixes such as `sk-`, connect **Gemini Vision** (`GEMINI_API_KEY`, `gemini-2.5-flash` default), or sign in through the official **Codex CLI** (`codex app-server` read-only session using your Codex account quota, with external tools, MCP, web search and local history disabled).
- **Speech warmup, offline TTS, opt-in Gemini Live, tray / PTT, Wayland & MCP auto-discovery.** Added background Sherpa-ONNX warmup (`SKYDIVE_SPEECH_WARMUP=0` to disable), a 12-second local phrase transcription check, optional offline voice playback (with headphone barge-in mode), opt-in **Gemini Live** real-time voice (with separate screen-sharing consent), opt-in system tray residency and in-panel push-to-talk (PTT), Linux Wayland XDG Desktop Portal annotations (plus a source-only AppImage build target and read-only Linux AT-SPI collector foundation), and opt-in local MCP bridge auto-discovery (`bridge.json`, `--status`, `--print-config`, `SKYDIVE_MCP_BRIDGE_ONLY=1`, and `skills/open-skydive/SKILL.md`).

## Downloads & verification

Installers for macOS (Apple silicon `.dmg` / `.pkg` and Homebrew cask), Windows x64 (`.exe`), Linux x64 (`.deb` / portable `.tar.gz`), standalone offline HTML and `SHA256SUMS.txt` are on the [v0.6.2 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.2). See [Packages & permissions](/valen-skydive/start/packaging/) for one-line install commands, SHA-256 verification and macOS first-launch steps.
