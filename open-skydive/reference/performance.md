---
title: "Performance & duplex checks"
description: "Measured duplex voice steering, Single vs Dual decision benchmarks, streamed action feedback, packaged Chromium trials, Linux X11 click latency and local OCR reuse."
---

# Performance & duplex checks

## Desktop workflows in v0.6.2

The benchmarks further below describe the exact builds and environments used for each measured run. Features added in **v0.6.2** carry explicit verification boundaries:

| Capability | Runtime mechanism | Verification & measurement status |
| --- | --- | --- |
| **Three-tier approval** | [Approval tiers](/open-skydive/start/models-and-privacy/#approval) apply to desktop vision: `always` prompts for clicks, drags, typing and key presses; `smart` auto-runs verified low-risk steps (Dual automatic clicks also require independent unmarked-frame location agreement and a low-risk verdict); `turbo` lasts one Single session. Sensitive actions require confirmation in every tier. | Unit and session tests cover policy decisions and the safety floor; cross-app confirmation counts remain unmeasured. |
| **Virtual pointer & display selection** | On macOS, Windows and X11, a transparent overlay shows the blue target pointer. Clicks recheck focus, display bounds and takeover before briefly moving and returning the system pointer; user input cancels cursor return. Drags, scrolls and hovers use native paths. | Pointer displacement time and click latency percentiles with cursor return are unmeasured (earlier X11 benchmarks predate cursor return). |
| **Local speech warmup & offline TTS** | Warmup preloads an installed Sherpa-ONNX recognizer without opening the mic (`SKYDIVE_SPEECH_WARMUP=0` disables it). Optional offline prompts use `say`, SAPI, `spd-say` or `espeak-ng`; speaker mode pauses mic input while headphone mode allows voice barge-in. | Warmup savings and time-to-silence on real hardware are unmeasured; `SKYDIVE_TIMINGS=1` logs `ttsStop`. |
| **Gemini Vision & Codex CLI** | Gemini Vision defaults to `gemini-2.5-flash` (with streaming and Single AX support). Codex uses a read-only local `codex app-server` session to send images and task context using your Codex quota (streaming previews and AX disabled). | No comparative latency benchmarks; Codex CLI was verified on macOS with `codex-cli 0.172.0` (Windows and Linux remain unverified). |
| **Gemini Live** | Opting in streams microphone audio to Google; desktop actions require separate screen-sharing consent and follow the active approval and Dual settings. | Live voice, interruption and action latencies are unmeasured on real devices. |
| **Linux Wayland & AppImage** | Wayland defaults to XDG Desktop Portal ScreenCast for annotations; pointer injection requires a verified global stop shortcut and RemoteDesktop permission, while keyboard injection, cursor return and XWayland fallback are disabled. [AppImage packaging](/open-skydive/start/packaging/#build-from-source) is independent of the display backend. | Covered by protocol and package-structure tests; GNOME/KDE Wayland sessions and AppImage startup on a clean Linux x64 host still need real-machine verification. Use X11 for full desktop control. |

## Duplex controls

Speech recognition, image capture and action planning run concurrently. Both **Single** and **Dual** use local streaming speech recognition (Sherpa ONNX) and a native vision model. Opening the app starts neither microphone capture nor screen sharing.

1. **Audio:** The [worklet](https://github.com/Valen-Team/open-skydive/blob/main/ui/audio-worklet.js) delivers 160 mono samples at 16 kHz per message (10 ms of audio). Recognition runs locally and emits partial transcripts while the microphone remains open.
2. **Early planning:** The [incremental planner](https://github.com/Valen-Team/open-skydive/blob/main/desktop/incremental.mjs) can send a stable transcript fragment with a current screenshot before the speaker finishes. Each turn owns its own draft; a changed instruction, scene or foreground window invalidates it.
3. **Early execution:** A draft never clicks on its own. The [step controller](https://github.com/Valen-Team/open-skydive/blob/main/desktop/voice-flow.mjs) accepts up to eight bounded clauses and can release a clearly delimited prefix (such as “then” or “然后”) while the next instruction is still being spoken. The final clause waits for the speech endpoint, and continuous execution follows the active approval policy.
4. **Dual verification:** The [decision provider](https://github.com/Valen-Team/open-skydive/blob/main/desktop/decision-provider.mjs) reads the unmarked frame without the planner's proposed point, locating named click targets in parallel with the planner and assessing risk early when a spoken step resolves to a unique landmark. Reuse requires the exact frame digest, gesture and point. A disagreement blocks the click.
5. **Takeover:** Sustained voice activity (0.015 RMS for 50 ms, 200 ms quiet to rearm) can hold a pending approval before the first transcript arrives, handing off to the intent classifier so revisions cancel stale actions. The input driver rechecks targets after a hold and blocks any interrupted mouse-down.
6. **Feedback & streamed actions:** In **Fast** mode, DeepSeek, Chat Completions, Responses, Anthropic and Gemini Vision support [streamed SSE action feedback](https://github.com/Valen-Team/open-skydive/blob/main/desktop/action-stream.mjs) so leading shapes preview and click review can overlap with tail generation. After input, observation starts immediately (with 50 ms and 150 ms retries if needed), and an unchanged screen blocks completion claims.

Set `SKYDIVE_TIMINGS=1` to log per-stage timings (`firstPartial`, `speechEndpoint`, `clauseLead`, `rollingStart`, `streamFirstAction`, `approval`, `visualReviewer`, `decisionSpeech`, `decisionTarget`, `decisionRisk`, `decisionReplan`, `riskReused`, `ttsStop`).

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

On macOS, supported desktop **Single** vision sessions can opt in per session (**Share visible control metadata (Accessibility)**) to attach filtered visible control metadata (`uiControls`) alongside the masked screenshot, including during streaming (execution waits for the final control ID and frame checks). Consent starts off, resets when switching scope, model or connection, expires on restart, and can be force-disabled with `SKYDIVE_AX_TREE=0`. Dual sessions do not support AX.

| Route | `uiControls` attached | Streaming + JSON fallback | Notes |
| --- | --- | --- | --- |
| Responses (`primary`, `alternate` non-`textOnly`) | Yes | Yes | Uses `desktop/vision.mjs` shared instructions and `requestText` |
| Chat Completions (`chat`) | Yes | Yes | Uses `desktop/chat-vision.mjs` |
| Anthropic (`anthropic`) | Yes | Yes | Uses `desktop/anthropic.mjs` |
| Gemini Vision (`gemini`) | Yes | Yes | Uses `desktop/gemini-vision.mjs` |
| DeepSeek regular vision (`deepseek`) | Yes | Yes | Covers both full and `directInstructions`; excludes `landmarks`, `indexDeepSeek` and `reviewing` |
| Codex CLI | No | No | Uses a single read-only planning response |
| Valen bbox, OCR (`textOnly`), Dual, Canvas, voice prelocation, MCP | No | Unchanged | Keeps the original protocol with zero AX reads |

Each eligible round captures one fresh masked screenshot and runs one bounded (150 ms) Worker-thread AX snapshot with matching start/end window verification and padded screenshot mask back-projection. Clicking an AX target verifies fresh pixels after clearing preview, runs live AX `hitTest` at the settled pointer position before mouse-down, and verifies a relevant visual change after input (rejecting clock-only corner repaints). In v0.6.1, AX clicks always require manual per-click confirmation; starting with v0.6.2, verified low-risk AX clicks follow the active approval tier while sensitive actions still require confirmation. When permission is absent, the Worker times out, or a target is absent from `uiControls` (such as unlabeled icons or Chromium page bodies without AX trees), planning continues on the screenshot coordinate path.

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
