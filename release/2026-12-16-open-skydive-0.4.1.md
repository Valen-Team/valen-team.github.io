---
slug: open-skydive-0.4.1
title: "Open Skydive 0.4.1 Preview — Single & Dual modes, duplex local speech and MCP"
description: "Open Skydive 0.4.1 introduces Single and Dual vision modes with Valen-Decision verification, local duplex streaming speech, multi-provider setup and the zero-dependency MCP server."
date: 2026-12-16T13:59:34Z
tags: [open-skydive]
product: Open Skydive
version: "0.4.1"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.1
---

## Highlights

- **Single and Dual modes at launch.** Start with **Single** for one-model vision planning or **Dual** to add independent **Valen-Decision 4B** verification for voice intent, unmarked-frame click localization, risk checks and visible results.
- **Offline practice canvas upfront.** Open the practice canvas directly from the launch screen with no API key or desktop permissions required.
- **Local duplex streaming speech.** Stream 10 ms audio frames locally through Sherpa ONNX, plan and execute bounded clauses while speaking, and revise tasks mid-flight (`Revise:` / 「改口」). Direct Gemini Live and OpenAI Realtime audio connections were removed in favor of local speech.
- **More providers & diagnostics.** Added native Anthropic Claude, OpenRouter, Ollama and LM Studio provider options alongside DeepSeek Vision and OpenAI, plus `npm run doctor`.
- **MCP server for coding agents.** Zero-dependency stdio server (`desktop/mcp.mjs`) with six tools (`skydive_observe`, `skydive_locate`, `skydive_decide`, `skydive_annotate`, `skydive_act`, `skydive_stop`) and an authenticated loopback desktop bridge.

## Downloads & docs

Fetch installers from the [v0.4.1 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.4.1) and read the [Models, Single/Dual & privacy guide](/valen-skydive/start/models-and-privacy/).
