---
slug: valen-skydive-0.2.0
title: "Open Skydive 0.2.0 · Select an area and review desktop actions"
description: "Select the part of your desktop you want to share, find controls by label and take over before a pending save. OCR clicks are reviewed, then checked again when the pointer settles. A missing, moved or ambiguous target ca"
date: 2026-12-15T07:12:37Z
tags: [valen-skydive]
product: Valen Skydive
version: "0.2.0"
github: https://github.com/Valen-Team/Valen-Skydive/releases/tag/v0.2.0
---

## Open Skydive 0.2.0

Select the part of your desktop you want to share, find controls by label and take over before a pending save. OCR clicks are reviewed, then checked again when the pointer settles. A missing, moved or ambiguous target cancels the click. The selection limits capture and pointer destinations. Keyboard input follows the focused window.

### Watch the workflows

- [Compare four quotes and save a decision](https://github.com/Valen-Team/open-skydive/releases/download/v0.2.0/quotes.mp4) · DeepSeek Flash reads local OCR text. An independent check verifies Cedar at USD 387 before and after saving.
- [Change an agenda by voice and text](https://github.com/Valen-Team/open-skydive/releases/download/v0.2.0/agenda.mp4) · An offline command selects the morning, a takeover cancels the first save and a new instruction saves the evening slot.

Both recordings use real X11 input on synthetic test windows. The recorder handles approvals. The agenda recording uses a synthetic voice. Check important decisions yourself. OCR and model responses can be wrong.

### Downloads

- **open-skydive.html** opens locally in a browser and operates only on a practice poster.
- **open-skydive-linux-x64.tar.gz** is an unsigned portable desktop build. Download the matching **.sha256** file, verify it and [follow the Linux instructions](https://github.com/Valen-Team/open-skydive/blob/v0.2.0/docs/packaging.md). X11 is required for desktop control.

The app defaults to local commands. To use two models on one provider, configure SKYDIVE_MODEL and SKYDIVE_ALTERNATE_MODEL, restart once and switch in Controls. Expand the task report to see review time, action timing and reported token usage.

[English guide](https://github.com/Valen-Team/open-skydive/blob/v0.2.0/README.md) · [中文使用说明](https://github.com/Valen-Team/open-skydive/blob/v0.2.0/README.zh-CN.md) · [Testing and limitations](https://github.com/Valen-Team/open-skydive/blob/v0.2.0/docs/testing.md)
