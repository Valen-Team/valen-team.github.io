---
title: "Performance checks"
description: "X11 approval-to-click timings, exact-match OCR reuse, live provider latency checks, local speech endpoints and reproduction steps."
---

# Performance checks

## 0.4.0 preview

### One click, two windows

A private 1440 × 900 Linux X11 display alternates buttons 1,079 pixels apart with fast pointer movement, two warm-ups and 12 measured clicks. The clock starts inside the approval handler and stops when the target window receives its trusted click event. Speech, network calls, recognition and human decision time are excluded.

| Build | Correct | Click p50 | Click p95 |
| --- | ---: | ---: | ---: |
| [0.3.0 source (`3ed71fa`)](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-before-next.json) | 12/12 | 59.1 ms | 61.4 ms |
| [0.4.0 preview source](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-after-next.json) | 12/12 | 25.9 ms | 27.5 ms |
| [0.4.0 preview Debian package](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-deb-04.json) | 12/12 | 27.4 ms | 34.6 ms |

Fast single clicks on Linux use an 8 ms settling delay and a 16 ms button hold (56% lower median time) while preserving final pointer position, display and takeover checks. OCR clicks, double clicks, drags, macOS and Windows keep their previous timing.

### Identical screen reads (OCR reuse)

Reproduce with `node tools/benchmark-ocr.mjs` ([script](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-ocr.mjs)) and Tesseract English data on PATH against the in-memory [800 × 560 fixture](https://github.com/Valen-Team/open-skydive/blob/main/tests/note.jpg) ([12 runs](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/ocr-next.json)):

| Read | p50 | p95 |
| --- | ---: | ---: |
| Two Tesseract passes | 279.101 ms | 328.932 ms |
| Fresh read with digest | 278.676 ms | 326.508 ms |
| Same image and language | 0.091 ms | 0.155 ms |

Every desktop check captures a fresh screenshot and retains only one SHA-256 digest and its text boxes for up to 3.5 seconds. Any changed byte, language change or memory clear triggers fresh OCR. Capture time is excluded.

### Live providers

On a synthetic Save note image (one trial per provider, different network paths, no OS input sent):

- DeepSeek Vision returned a correct proposal in **673 ms**.
- Gemini Live returned a correct proposal in **891 ms** on an established connection (WebSocket setup took an additional **759 ms**).
- A synthetic English spoken trial running OCR and Gemini Live planning concurrently located the button **1,323 ms** after local speech detection ended.

To use an HTTP proxy, export `HTTPS_PROXY` (and optionally `NO_PROXY`) in the launching shell before starting the app.

## Earlier checks in v0.3.0

### Clicks on Linux X11 (0.2.0 → 0.3.0)

Private 1440 × 900 Xvfb screen, alternating targets 1,079 pixels apart, local mode, Fast pointer speed ([`tools/benchmark-x11.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-x11.mjs)):

| Version | Correct | Pointer arrival p50 | Click p50 | Click p95 |
| --- | ---: | ---: | ---: | ---: |
| [0.2.0](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/before-x11.json) | 12/12 | 282.7 ms | 352.3 ms | 358.4 ms |
| [0.3.0 source](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/after-x11.json) | 12/12 | 1.4 ms | 58.5 ms | 63.0 ms |
| [0.3.0 final DEB](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/deb-x11.json) | 12/12 | 1.2 ms | 58.8 ms | 63.1 ms |

Direct pointer movement for ordinary targets cut median approval-to-click time by 83% while retaining drags, takeover and target checks.

### Local speech endpointing and warm pool

- In [replay data for six synthetic 16 kHz recordings](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/speech03.json), switching trailing silence from 550 ms (**Normal**) to 320 ms (**Fast**) produced the first final transcript 150–300 ms earlier with identical segmentation. Keep **Normal** for commands with mid-sentence pauses.
- Keeping local speech weights resident in memory for up to 45 seconds after muting ([`desktop/speech-pool.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech-pool.mjs)) reduced worker readiness on reopen from **4,282 ms** to **under 1 ms** in the extracted Debian build.

## Reproduce

Run only on an isolated Linux Xvfb display (see [Testing & demos](/open-skydive/reference/testing/) for required tools):

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/benchmark-x11.mjs'
node tools/benchmark-speech.mjs voice.wav rms-Click_morning_slot.wav
SKYDIVE_TIMINGS=1 SKYDIVE_TEST_WAV=voice.wav node tools/check-desktop.mjs
```
