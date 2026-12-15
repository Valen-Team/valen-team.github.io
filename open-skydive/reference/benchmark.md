---
title: "Action latency comparison"
description: "Engineering timing check comparing local OCR + text planning against direct screenshot vision on a synthetic button-click fixture."
---

# Measuring time to a usable action

This engineering check asks two routes to execute “Click the Save note button” on the same [800 × 560 synthetic application frame](https://github.com/Valen-Team/open-skydive/blob/main/tests/note.jpg):

- **Text path**: extracts screen labels locally with Tesseract and sends labeled boxes to Chat Completions (`deepseek-v4.1-flash`).
- **Vision path**: sends the JPEG directly to Responses (`gpt-6-luna`).

A hit requires the first action to click inside a conservative centered hit box on the button. No OS click is delivered.

## Run measurements (2026-12-15)

Five alternating trials per path with a 30-second timeout. Values are elapsed milliseconds from the in-memory frame to a validated action (each text trial includes a fresh Tesseract OCR pass):

| Trial | OCR | DeepSeek API | OCR + `deepseek-v4.1-flash` | `gpt-6-luna` with pixels |
| --- | ---: | ---: | ---: | ---: |
| 1 | 153 | 1,144 | 1,297 | Timeout at 30,001 |
| 2 | 144 | 332 | 476 | 14,299 |
| 3 | 137 | 458 | 594 | 2,555 |
| 4 | 130 | 368 | 498 | 2,102 |
| 5 | 129 | 874 | 1,004 | 1,558 |
| **Median of hits** | | | **594 ms** | **2,328.5 ms** |
| **Hits** | | | **5/5** | **4/5** |

On this labeled-button fixture, the local OCR + text route achieved a **3.9× lower median time to action** (594 ms vs. 2,328.5 ms). Timings exclude audio endpointing, screen capture, mouse motion, review and follow-up verification, and do not predict behavior on unlabeled icons or charts.

## Reproduce

Configure a compatible endpoint serving both models, install Tesseract with English data and run from the repository root (five rounds make ten API calls; the script uses the repository fixture and never captures your desktop):

```sh
SKYDIVE_TEST_MODEL=1 node tools/benchmark.mjs 5
```

To inspect per-stage timings inside the desktop app, launch with `SKYDIVE_TIMINGS=1 npm start`.
