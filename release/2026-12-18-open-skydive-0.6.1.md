---
slug: open-skydive-0.6.1
title: "Open Skydive 0.6.1 — Welcome demo flow, one-line installers & updates, macOS Accessibility and skydive_verify"
description: "Open Skydive 0.6.1 adds a one-click offline demo and mic test on Welcome, floating-bar startup for returning users, one-line installers, Homebrew and in-app updates, opt-in macOS Accessibility metadata in Single mode, grouped keyboard approvals in Single and Dual, and the skydive_verify MCP tool."
date: 2026-12-18T08:18:15Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.1"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1
---

## Highlights

- **Welcome flow, one-click demo & floating startup bar.** First launch opens **Welcome** with **Try the demo** (runs an offline guided canvas walkthrough without an API key or desktop permissions), **Set up speech** (with a local 6-second microphone meter and device picker) and **Connect your desktop** (**OpenAI** selected by default, **DeepSeek** or **Custom endpoint**, plus a **Guide only** launch option). Returning users with a configured model go straight to the floating bar with capture and microphone off until requested.
- **One-line terminal installers, Homebrew cask & in-app updater.** Install from the terminal on macOS or Linux (`install.sh`), macOS Homebrew (`valen-team/skydive/open-skydive`) or Windows PowerShell (`install.ps1`), each verifying the release SHA-256 before installing. Writable installs can check and apply SHA-256-verified updates from **Settings → Check for updates**.
- **macOS Accessibility hybrid planning & Single/Dual workflow controls.** On macOS in **Single** vision mode, you can opt in per session to share filtered visible control metadata (`uiControls`, excluding input values and password fields; disable with `SKYDIVE_AX_TREE=0`) with per-click confirmation and live AX `hitTest` checks. **Group keyboard approvals** (off by default, showing which focused app holds approval) now works in both **Single** and **Dual** desktop modes, alongside checkpointed pause/resume, bounded self-correction, `shift+enter`, `primary+x` and horizontal scroll (`dx`).
- **`skydive_verify` MCP tool, `doctor --json` & cross-platform fixes.** Added read-only `skydive_verify` (`verified`, `failed`, or `uncertain`) and JSON-RPC cancellation handling to `desktop/mcp.mjs`, `--json` output and settings fix hints for `doctor`, pause-tolerant English and Mandarin voice corrections, OCR scan deduplication, and Windows virtual-desktop `SendInput` and UIPI takeover hardening.

## Downloads & verification

Installers for macOS (Apple silicon `.dmg` / `.pkg` and Homebrew cask), Windows x64 (`.exe`), Linux x64 (`.deb` / portable `.tar.gz`), standalone offline HTML and `SHA256SUMS.txt` are on the [v0.6.1 GitHub release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.1). See [Packages & permissions](/valen-skydive/start/packaging/) for one-line install commands, SHA-256 verification and macOS first-launch steps.
