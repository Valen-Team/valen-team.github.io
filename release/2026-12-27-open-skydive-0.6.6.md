---
slug: open-skydive-0.6.6
title: "Open Skydive 0.6.6 — Floating capsule, Skywing companion, per-app privacy & local document tools"
description: "Shrink the bar into a floating capsule with step history and the optional Skywing companion, set per-app Allow/Observe/Exclude privacy rules with window masking, edit Excel/Word/PPT/PDF locally as previews & copies, export calendar drafts, switch to Brazilian Portuguese, and use private IPC MCP auto-discovery and unified idle updates."
date: 2026-12-27T13:00:00Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.6"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.6
---

## What changed

- **Floating capsule, step drawer & Skywing companion.** Narrow the control bar into a sleek floating capsule showing live status, partial transcripts, inline approvals and a one-click **Stop** button, open the step progress drawer, or ask for a read-only hint (**One-shot guide**). Enable the optional illustrated **Skywing** desktop companion (light/dark themes, pointer avoidance and click-through). Switch between English, Simplified Chinese, Spanish and Brazilian Portuguese directly from the header.
- **Per-app privacy & private IPC MCP.** Set any local app to **Allow**, **Observe only** or **Exclude** to mask sensitive windows from screenshots, Accessibility, OCR, Live sharing and MCP. Export redacted diagnostics JSON before sharing. Local MCP auto-discovery now defaults to a user-private Unix domain socket (macOS/Linux) or named pipe (Windows) with zero listening TCP ports.
- **Local document & calendar tools.** Install the optional isolated Python runtime in Settings to inspect and edit spreadsheets (`.xlsx`/`.csv`), Word, PowerPoint and PDF files locally—changes are previewed and saved as a new copy so originals stay untouched. Preview calendar and reminder drafts before exporting `.ics` files or writing to macOS Calendar/Reminders.
- **Voice, control & updates.** Correct requests mid-task, resume interrupted typing in approved fields, and pause/resume speech pack downloads. Installed Apple silicon, Windows x64 and Linux x64 builds check for updates automatically when idle and let you **Update and restart**, postpone for 24 hours (**Later**), or **Skip this version** (Ubuntu DEB upgrades prompt for system authorization).

## Downloads

Both Apple silicon installers (DMG and PKG) are signed with Developer ID and notarized by Apple. The **Windows x64 EXE is unsigned** while the SignPath certificate is pending—check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.6/SHA256SUMS.txt) before opening it, and choose **More info → Run anyway** if SmartScreen prompts. On Linux x64, choose the Debian/Ubuntu DEB or the portable archive for X11. See [installation and permissions](/valen-skydive/start/packaging/) or [all release assets](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.6).
