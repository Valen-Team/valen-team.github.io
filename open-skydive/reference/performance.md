---
title: "Performance & duplex checks"
description: "Measured duplex voice steering, Single vs Dual decision benchmarks, streamed action feedback, packaged Chromium trials, Linux X11 click latency and local OCR reuse."
---

# Performance & duplex checks

## Duplex controls

Speech recognition, image capture and action planning run concurrently. Both **Single** and **Dual** use local streaming speech recognition (Sherpa ONNX) and a native vision model. Opening the app starts neither microphone capture nor screen sharing.

1. **Audio:** The [worklet](https://github.com/Valen-Team/open-skydive/blob/main/ui/audio-worklet.js) delivers 160 mono samples at 16 kHz per message (10 ms of audio). Recognition runs locally and emits partial transcripts while the microphone remains open.
2. **Early planning:** The [incremental planner](https://github.com/Valen-Team/open-skydive/blob/main/desktop/incremental.mjs) can send a stable transcript fragment with a current screenshot before the speaker finishes. Each turn owns its own draft; a changed instruction, scene or foreground window invalidates it.
3. **Early execution:** A draft never clicks on its own. The [step controller](https://github.com/Valen-Team/open-skydive/blob/main/desktop/voice-flow.mjs) accepts up to eight bounded clauses and can release a clearly delimited prefix (such as “then” or “然后”) while the next instruction is still being spoken. The final clause waits for the speech endpoint, and every desktop click still requires approval.
4. **Dual verification:** The [decision provider](https://github.com/Valen-Team/open-skydive/blob/main/desktop/decision-provider.mjs) reads the unmarked frame without the planner's proposed point, locating named click targets in parallel with the planner and assessing risk early when a spoken step resolves to a unique landmark. Reuse requires the exact frame digest, gesture and point. A disagreement blocks the click.
5. **Takeover:** Sustained voice activity (0.015 RMS for 50 ms, 200 ms quiet to rearm) can hold a pending approval before the first transcript arrives, handing off to the intent classifier so revisions cancel stale actions. The input driver rechecks targets after a hold and blocks any interrupted mouse-down.
6. **Feedback & streamed actions:** In **Fast** mode, DeepSeek, Chat Completions, Responses and Anthropic support [streamed SSE action feedback](https://github.com/Valen-Team/open-skydive/blob/main/desktop/action-stream.mjs) so leading shapes preview and click review can overlap with tail generation. After input, observation starts immediately (with 50 ms and 150 ms retries if needed), and an unchanged screen blocks completion claims.

Set `SKYDIVE_TIMINGS=1` to log per-stage timings (`firstPartial`, `speechEndpoint`, `clauseLead`, `rollingStart`, `streamFirstAction`, `approval`, `visualReviewer`, `decisionSpeech`, `decisionTarget`, `decisionRisk`, `decisionReplan`, `riskReused`).

## Decision providers {#decision-providers}

Configure `SKYDIVE_DUAL_DECIDER` in the launch environment (or `.env` in a source checkout) and restart:

| Value | Destination and model |
| --- | --- |
| `valen` (default) | Hosted Valen (`https://api.valen-team.workers.dev`) or `VALEN_API_URL`, using `VALEN_MODEL` (default `valen-4b` in Dual) and optional `VALEN_API_KEY`. |
| `decisions` | Independent `/v1/decisions` server supporting `choice` and `bbox` (`DECISION_BASE_URL`, `DECISION_MODEL`, optional `DECISION_API_KEY`). |
| `jev` | Direct TypeSafe `/v1/systemone` with `TYPESAFE_API_KEY` or `JEV_API_KEY` and `JEV_MODEL` (default `jev-latest`). |
| `planner` | Same planner model re-reads the unmarked frame independently; no separate decision service. |

## Single vs Dual decision benchmark

Source: [`docs/benchmarks/dual-decision.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/dual-decision.json) · [Reproduction](/open-skydive/reference/testing/#voice-control-of-a-separate-chromium-browser).

Linux source build driving a separate Chrome 159 profile via native X11 clicks, using DeepSeek Flash, local streaming ASR and synthetic English WAVs across TodoMVC (`Active → Completed → All`) and Chrome Settings (`Appearance → Performance → System`) with prelocation off. Timings are in milliseconds for successful trials (starting at the first audible packet through verification of the third browser state; excluding speech worker startup and human reaction time).

| Configuration | Completed | Verified clicks | First click p50 | Task p50 | Task p95 | Requests p50 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original Dual (Valen 4B) | 1/6 | 3/18 | 5,078 | 7,377 | — | 21 |
| Original Dual (planner review) | 5/6 | 16/18 | 3,057 | 6,280 | 7,172 | 6 |
| Intermediate Dual (before early risk) | 6/6 | 18/18 | 3,382.5 | 6,453 | 6,623 | 15 |
| Updated Dual (Valen 4B) | 10/10 | 30/30 | 2,906.5 | 5,891.5 | 7,314 | 15 |
| Updated Single | 9/10 | 28/30 | 3,230 | 6,002 | 7,864 | 3 |

Updated Dual reused early risk checks for all 30 clicks with zero planner location fallbacks, landing the first click before speech ended in 9/10 trials. Decision call p50 / p95 was **99 / 172 ms** for speech routing, **228.5 / 266 ms** for target localization and **225.5 / 315 ms** for risk. Adding two follow-up checks with single-retry fresh observation on conflicting outcomes brought updated Dual to **12/12** (task median **5,989 ms**).

## Packaged app browser trials

Source: [`docs/benchmarks/native-browser.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/native-browser.json).

Twelve trials using the Linux x64 `.deb` build, native X11 input, Chrome 159, DeepSeek Flash and local streaming ASR (prelocation off). All 12 runs completed all three clicks in order, and **every first click landed before the last audible packet** (negative values indicate completion before speech ended; medians in ms, excluding cold worker startup of 4.45 s and human approval time):

| Task & recording | First click vs speech end | Speech end to verified result | First voice to verified result | Approval per click |
| --- | ---: | ---: | ---: | ---: |
| [TodoMVC · Single](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-single-tabs.mp4?raw=true) | −1,655 | 1,225 | 5,589 | 29 |
| [TodoMVC · Dual](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-dual-tabs.mp4?raw=true) | −1,457 | 1,339 | 5,705 | 30 |
| [Chrome settings · Single](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-single-settings.mp4?raw=true) | −764 | 1,692 | 5,552 | 29 |
| [Chrome settings · Dual](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/linux-dual-settings.mp4?raw=true) | −737 | 1,656 | 5,516 | 32 |

## Rolling localization & streamed action replay

Source: [`docs/benchmarks/duplex-streaming.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/duplex-streaming.json) and [`docs/benchmarks/streaming-navigation.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/streaming-navigation.json).

Six Single trials per revision across TodoMVC and Chrome Settings (medians in ms, 18/18 verified clicks in both builds):

| Interval | Baseline `41af203` | Rolling localization build |
| --- | ---: | ---: |
| First audible packet to first click | 2,917 | 3,028.5 |
| Last audible packet to second proposal | 755.5 | 120.5 |
| Last audible packet to second click | 891 | 249 |
| Last audible packet to verified third result | 1,949 | 1,396 |
| First audible packet to verified third result | 6,093 | 5,515 |
| Total model requests across 6 trials | 26 | 21 |

In paired local SSE vs buffered JSON replay (`npm run benchmark:streaming`, 5 pairs with first action at 35 ms and tail at +210 ms), overlapping click review and approval with tail generation cut simulated dispatch from **379 ms → 248 ms** (−131 ms). In Chrome disturbance checks, edge clock ticks did not cancel planning, list refresh shifts cancelled stale plans in **294 ms**, and target-occluding dialogs cancelled pending approvals in **127 ms** before re-reading the page.

## DeepSeek screenshot vs OCR comparison

Measured from an in-memory JPEG to a validated click proposal for “Click Morning slot” (four alternating trials; see [reproduction](/open-skydive/reference/testing/#deepseek-screenshot-and-ocr-comparison)):

| Input route | Four trials, ms | Median | In target |
| --- | --- | ---: | ---: |
| Official `deepseek-flash`, screenshot | 497, 517, 502, 382 | 499.5 ms | 4/4 |
| Official `deepseek-flash`, local OCR + text | 582, 481, 564, 476 | 522.5 ms | 4/4 |
| `deepseek-v4.1-flash` text route with OCR | 499, 331, 329, 319 | 330 ms | 4/4 |

## macOS accessibility hybrid planning (Single vision) {#macos-accessibility}

On macOS, desktop **Single** vision sessions can opt in per session (**Share visible control metadata (Accessibility)**) to attach filtered visible control metadata (`uiControls`) alongside the masked screenshot. The toggle defaults to off, is never persisted across restarts, resets when switching scope, model or connection, and can be force-disabled with `SKYDIVE_AX_TREE=0`.

| Route | `uiControls` attached | Streaming + JSON fallback | Notes |
| --- | --- | --- | --- |
| Responses (`primary`, `alternate` non-`textOnly`) | Yes | Yes | Uses `desktop/vision.mjs` shared instructions and `requestText` |
| Chat Completions (`chat`) | Yes | Yes | Uses `desktop/chat-vision.mjs` |
| Anthropic (`anthropic`) | Yes | Yes | Uses `desktop/anthropic.mjs` |
| DeepSeek regular vision (`deepseek`) | Yes | Yes | Covers both full and `directInstructions`; excludes `landmarks`, `indexDeepSeek` and `reviewing` |
| Valen bbox, OCR (`textOnly`), Dual, Canvas, voice prelocation, MCP | No | Unchanged | Keeps original protocol with zero AX reads |

Each eligible round captures one fresh masked screenshot and runs one bounded (150 ms) Worker-thread AX snapshot with matching start/end window verification and padded screenshot mask back-projection. Clicking an AX target forces manual per-click approval, verifies fresh pixels after clearing preview, runs live AX `hitTest` at the settled pointer position before mouse-down, and verifies a relevant visual change after input (rejecting clock-only corner repaints). When permission is absent, the Worker times out, or a target is absent from `uiControls` (such as unlabeled icons or Chromium page bodies without AX trees), planning continues on the screenshot coordinate path.

## Earlier v0.4.0 & v0.3.0 baseline checks

### Fast clicks on Linux X11 (v0.2.0 → v0.4.0)

Private 1440 × 900 Linux X11 display alternating targets 1,079 pixels apart (2 warm-ups, 12 measured clicks, approval handler to trusted click in a second window):

| Build | Correct | Click p50 | Click p95 |
| --- | ---: | ---: | ---: |
| [0.2.0](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/before-x11.json) | 12/12 | 352.3 ms | 358.4 ms |
| [0.3.0 final DEB](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/deb-x11.json) | 12/12 | 58.8 ms | 63.1 ms |
| [0.4.0 preview source](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-after-next.json) | 12/12 | 25.9 ms | 27.5 ms |
| [0.4.0 preview DEB](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-deb-04.json) | 12/12 | 27.4 ms | 34.6 ms |

### Identical screen reads (OCR reuse)

Reproduce with `node tools/benchmark-ocr.mjs` on [`tests/note.jpg`](https://github.com/Valen-Team/open-skydive/blob/main/tests/note.jpg) (12 runs, [`docs/benchmarks/ocr-next.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/ocr-next.json)):

| Read | p50 | p95 |
| --- | ---: | ---: |
| Two Tesseract passes | 279.10 ms | 328.93 ms |
| Fresh read with SHA-256 digest | 278.68 ms | 326.51 ms |
| Exact-match cache reuse (up to 3.5 s) | 0.09 ms | 0.16 ms |

### Speech endpointing & warm worker pool

- **Endpoint threshold:** Fast mode uses a 400 ms trailing-silence threshold (Normal uses 550 ms). Across five synthetic Mandarin clips ([`docs/benchmarks/speech04.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/speech04.json)), Fast finished 160 ms earlier on three clips with identical transcripts.
- **Warm pool:** Keeping the Sherpa ONNX recognizer resident for up to 45 seconds after muting reduced reopen readiness in the Debian build from **4,282 ms** to **under 1 ms**.
- **Frame compression:** Fast desktop vision without local OCR uses JPEG quality 78 instead of 90, cutting three 1120 × 820 test frames by 34% (`391.9 KB → 258.8 KB`, [`docs/benchmarks/frames04.json`](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/frames04.json)).

Full raw tables and archived measurements are in [`docs/performance.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/performance.md), [`docs/dual-decision.zh-CN.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/dual-decision.zh-CN.md) and [`docs/streaming-planner.zh-CN.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/streaming-planner.zh-CN.md).
