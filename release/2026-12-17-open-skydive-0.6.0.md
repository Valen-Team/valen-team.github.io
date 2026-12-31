---
slug: open-skydive-0.6.0
title: "Open Skydive 0.6.0 — Start-screen model setup, direct URLs and grouped keyboard approvals"
description: "Open Skydive 0.6.0 lets you connect DeepSeek, OpenAI or custom Responses/Chat Completions endpoints from the start screen, open URLs directly in your browser, opt into grouped keyboard approvals, and hardens high-DPI capture, MCP and speech-pack reinstalls."
date: 2026-12-17T09:21:49Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.0"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.0
---

## Highlights

- **Start-screen model setup & custom endpoints.** Choose **DeepSeek**, **OpenAI** (`gpt-6.1-terra`, `gpt-6-luna`, `gpt-6.2-sol`, or enter a model ID) or **Custom endpoint** (**Responses** or **Chat Completions**) right from the launch screen. DeepSeek, OpenAI and custom Chat Completions probes send a built-in test image without capturing your desktop. Public endpoints require HTTPS; `localhost` and private-network IP literals also allow HTTP (sent unencrypted).
- **Direct browser navigation.** With desktop control and local shortcuts enabled, explicit requests such as `Open https://example.com in Edge` launch that URL directly in the installed browser instead of asking a model to locate the address bar.
- **Grouped keyboard approvals (opt-in).** Off by default; enable in **Speech and action options** for typed **Single** tasks to approve consecutive typing, select-all, Tab and arrow navigation inside the focused app in one step. Clicks, Enter, flagged actions, app switches, new commands or pointer takeover still require separate approval and reset the group.
- **Capture, MCP, decision & speech-pack hardening.** High-DPI capture now stops safely when the primary display cannot be identified; switching planners preserves separate decision provider settings; reinstalling repairs incomplete or damaged speech packs; and interrupted MCP requests are handled cleanly.

## Downloads & verification

Installers for macOS (Apple silicon `.dmg` / `.pkg`), Windows x64 (`.exe`), Linux x64 (`.deb` / portable `.tar.gz`), standalone offline HTML and `SHA256SUMS.txt` are on the [v0.6.0 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.0). See [Packages & permissions](/valen-skydive/start/packaging/) for SHA-256 verification and macOS first-launch steps.
