---
title: "Quick start & shortcuts"
description: "Try Open Skydive in three steps, watch desktop workflow recordings, and configure local shortcuts, optional speech and approval rules."
---

# Quick start & shortcuts

## Try it in three steps

1. **Run a browser demo.** Open the [online interactive canvas](pathname:///open-skydive/demo/) directly (or download the [standalone offline HTML](https://github.com/Valen-Team/open-skydive/blob/main/docs/open-skydive.html)) and click **Run demo**. The poster switches to sunset, changes its title to *Golden Hour* and circles Favorite. No account, API key or desktop permission is required.
2. **Point something out.** In the desktop app, choose **Annotate desktop**, select part of your primary display and confirm **Guide only**. Try `mark 500,500 Center` to circle the middle of the selection.
3. **Control a browser.** Open the [illustrated field guide](https://github.com/Valen-Team/open-skydive/blob/main/docs/field-guide.html) in your browser. Choose **Control desktop** with **Local commands** and turn off **Guide only**. Try `find then type "Sunset Ridge"`, reviewing the shortcut and text separately. The final `circle "17:40"` step also needs **Find labels with local OCR** and Tesseract on your PATH.

**Take over** by moving the pointer during execution or clicking outside the bar during review. Press **Esc twice within one second** to exit desktop control. Stopping cannot undo input already delivered.

## Desktop workflow recordings

### Compare quotes across windows (25 s)

![Compare quotes across windows](/img/open-skydive/quotes-en.gif)

Check four suppliers against a two-day deadline and a \$400 limit. The draft fills in eight Cedar kits at \$45 each plus \$27 delivery using local OCR and DeepSeek.

[Watch full clip (25 s)](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-en.mp4) · [Unedited desktop capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-full.mp4)

### Change a booking before saving (26 s)

![Change a booking before saving](/img/open-skydive/workshop-en.gif)

A voice command selects the morning workshop. Six more people join, so the operator interrupts the save and switches to the 30-seat evening session.

[Watch full clip (26 s)](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-en.mp4) · [Unedited desktop capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-full.mp4)

All recordings use sample data and scripted approvals on an isolated Linux X11 desktop. See [Testing & demos](/open-skydive/reference/testing/) for reproduction steps.

## Local shortcuts, speech and pointer speed

**Local shortcuts** is enabled by default for desktop control. In local mode or with a non-Realtime model selected, exact single commands such as `scroll down`, `new tab`, `find on page`, `next tab` and `mark 500,500` run locally without a model request. With local OCR enabled, explicit quoted labels such as `circle "Save note"` also run locally. Review rules and **Guide only** still apply.

Place the pointer over a scrollable page inside the selection, submit `scroll down` with Enter, and send `a little more` within **15 seconds** to scroll a shorter distance in the same direction. Turn off **Settings → Local shortcuts** to disable this matching and follow-up. Choose **Local commands** to keep tasks offline.

**Voice is optional.** Return to **Practice canvas** in the desktop app and select **Settings → Download speech pack**. The installer fetches and verifies the [English and Mandarin speech model](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models) (about 134 MB) using `curl` and `tar` with bzip2 support. Press the microphone to listen, **Stop** to cancel the task, and the waveform button to end listening.

Muting local speech discards the current audio stream. The recognizer stays in memory for up to 45 seconds to speed up the next start.

**Settings → Pointer speed** also controls local speech endpointing: **Fast** uses a 320 ms trailing silence threshold; **Normal** and **Slow** use 550 ms. Switch back to **Normal** if mid-sentence pauses split commands.

## Desktop actions with approval

1. **Mark a real window.** Open a test document, choose **Control desktop → Select area** and drag around part of your primary display. Keep **Local commands** and **Guide only**, then try `mark 500,500` (each axis runs from 0 to 1000 within your selection).
2. **Find a label.** Enable **Find labels with local OCR** (requires Tesseract on PATH with English data; for Chinese, install Simplified Chinese data and set `SKYDIVE_OCR_LANG=eng+chi_sim` before launch) and try `circle "Save note"`.
3. **Approve an action.** Turn off **Guide only** and try `click "Save note"` or a sequence such as `click "Enter title" then type "Practical Color Theory"`. Verify the highlighted target before pressing **Approve**.

**Check keyboard focus.** The selection restricts desktop capture, OCR and pointer targets, while keyboard input goes to the currently focused window. Typing, keyboard shortcuts, drags, double-clicks, right-clicks and OCR clicks always require desktop approval. For OCR clicks, Open Skydive re-verifies a unique label match after moving the pointer; a missing, duplicated or displaced label cancels the click.

After a pause, type a correction or choose **Resume**. Issue a fresh command after an interrupted click.
