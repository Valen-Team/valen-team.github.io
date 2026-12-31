---
slug: open-skydive-0.6.7
title: "Open Skydive 0.6.7 — Reliable action verification, task recovery & local workflow rehearsal"
description: "Distinguish sending an action from verifying its result, pause stagnant loops, opt in to save and resume paused tasks across restarts, rehearse workflows locally with sample values, add Portuguese to Whisper, and harden Windows target rechecks, voice playback and local document/calendar handling."
date: 2026-12-28T07:10:39Z
tags: [open-skydive]
product: Open Skydive
version: "0.6.7"
github: https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7
---

## What changed

- **More reliable desktop control.** Open Skydive now distinguishes sending an action from verifying its outcome, pauses repeated attempts that make no progress, and discards stale actions when a task stops or changes. On Windows, it rechecks the target window before sending input.
- **Task recovery & saved summaries.** Opt in to save paused tasks locally and resume them after restarting. You can also save a summary and choose when to attach it to a new task.
- **Workflow preview & local rehearsal.** Preview changes before importing workflows, export a subset of workflows, and rehearse saved steps locally with sample values. Experimental multi-step background workflows on macOS require explicit approval.
- **Voice, documents & calendars.** Stopping playback clears pending audio more reliably, offline dictation preserves word boundaries around punctuation and dictionary terms, and the optional Whisper recognizer adds Portuguese support. Document and calendar fixes cover formula references after filtering, duplicate headers, CSV date sorting, calendar time zone offsets, and keeping the previous document runtime available if an update fails.

## Upgrading from v0.6.6

Open **Settings → Check for updates** and follow the prompt when idle, or quit Open Skydive and install the matching v0.6.7 package over your existing installation (keep your user data directory). Apple silicon macOS DMG and PKG installers are signed with Developer ID and notarized by Apple; Ubuntu DEB upgrades prompt for system authorization.

The **Windows x64 EXE is unsigned** while the SignPath release certificate is pending—verify [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) before opening it (the checksum verifies file integrity only), and choose **More info → Run anyway** if SmartScreen prompts. See [installation and permissions](/valen-skydive/start/packaging/) or [all release assets](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7).
