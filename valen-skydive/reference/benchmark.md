---
title: Action latency
description: How to interpret a historical comparison of OCR and direct image input for one synthetic button.
---

# Action latency

## What was timed?

Each trial started with the same [synthetic screen](https://github.com/Valen-Team/valen-skydive/blob/main/tests/note.jpg) in memory and ended when a proposed click landed inside the Save note button. One route read labels with OCR. The other sent pixels. Neither route moved a mouse.

The [trial table and reproduction steps](https://github.com/Valen-Team/valen-skydive/blob/main/docs/benchmark.md) include the timeout and API costs. Compare hit counts alongside median latency. A median over successful attempts excludes timeouts.

For whole tasks, see the [performance archive](performance.md).
