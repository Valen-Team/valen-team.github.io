---
title: "Testing & demos"
description: "Run Open Skydive automated unit, UI, desktop, Single/Dual and X11 test suites, voice replay harnesses and Chromium or desktop workflow demo scripts."
---

# Testing & demos

Use Node.js 22.12+ (or Node 24) and run `npm ci` followed by `npx install-electron`. Desktop tests use an isolated temporary application profile. [CI](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/ci.yml) runs on PRs and pushes to `main`, executing `npm test`, checking both field guides against Git and testing the freshly built offline canvas in Chrome with no API keys, speech packs or desktop permissions required. The [release workflow](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) builds `out/open-skydive.html` from the tagged source and publishes it with its `.sha256` digest on GitHub Releases.

## Automated test suite

| Command | Coverage |
| --- | --- |
| `npm test` | Protocol validation, cancellation, replay protection, provider isolation, OCR, incremental speech and visual checks |
| `npm run doctor` | Checks Node, Electron, speech pack, offline TTS, Tesseract OCR, display environment and configured endpoints (pass `-- --json` for machine-readable output) |
| `npm run build:demo` | Builds `out/open-skydive.html` (add `-- --docs` to also refresh `docs/field-guide.html` and `docs/field-guide-zh.html`) |
| `npx playwright-core install chromium && npm run test:ui` | English and Chinese UI, desktop and narrow screens, guide mode and takeover |
| `npm run test:moon` | Moon Beat language switching, one-command poster edits, seat updates, music and session isolation (`SKYDIVE_POSTER_WAV=...` adds virtual mic replay) |
| `npm run test:desktop` | Electron practice canvas and click-through annotation layer (`SKYDIVE_TEST_WAV=...` adds speech; `SKYDIVE_TEST_MODEL=1` adds a billable model call) |
| `npm run test:dual-brain` | Electron practice canvas with local planner and Valen fixtures: partial/early completion, repeated-action recovery, timeout, takeover, task revision and opt-in |
| `npm run test:single-brain -- --audio out/sunset.wav` | Practice canvas voice replay with virtual 16 kHz microphone (`--baseline`, `--plan-only`, `--env .env --brain single\|dual`) |
| `npm run test:setup` | Session-only connection, invalid URL rejection, private-IP HTTP rules, mode selection, key isolation and clearing |
| `npm run benchmark:streaming` | Offline paired replay comparing buffered JSON vs streamed SSE action review and dispatch |
| `npm run benchmark:x11` | Isolated 1440 × 900 Xvfb approval-to-click benchmark |
| `npm run benchmark:speech -- FILE.wav` | Compare Fast vs Normal speech endpointing on identical PCM |
| `node tools/benchmark-suite.mjs --out-md out/bench.md` | 30-task provenance-separated benchmark suite comparing automated coverage and timings (add `--skip-speech` or `--baseline <json>`) |
| `SKYDIVE_TEST_MODEL=1 node tools/benchmark.mjs 5` | Run the two-provider [action latency comparison](/open-skydive/reference/benchmark/) |

## Live interruption and Windows typing recovery {#recovery-tests}

From the project root, run the following checks without a provider key. The first group simulates live events and checks read-only questions, pause controls and Qwen Live. The second covers local field verification, interrupted sessions and the recovery dialog in Chromium.

```sh
node --test tests/live-follow-up.test.mjs tests/live-interruption.test.mjs tests/live-paused-ui.test.mjs tests/qwen-live.test.mjs
node --test tests/recovery-editor.test.mjs tests/windows-input-verifier.test.mjs tests/ax-windows.test.mjs tests/session.test.mjs tests/voice-input-guard.test.mjs
node tools/check-recovery-ui.mjs
```

These checks use simulated providers and controls. For native Windows checks on a disposable interactive desktop, see [UIA integration probes](https://github.com/Valen-Team/open-skydive/blob/v0.6.4/docs/windows-input-verifier.md#testing).

## Isolated X11 native test

Install `Xvfb`, `xauth`, `xdotool`, `libXtst` and a compositor (`xcompmgr`). Always run against a dedicated empty display — never your active desktop:

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run test:x11'
```

- Add `SKYDIVE_TEST_OCR=1` to verify decoy-button rejection and post-move OCR re-verification.
- Add `SKYDIVE_TEST_MODEL=1` to send the virtual display (or OCR labels) to your configured provider and verify live annotation bounds.
- Export `SKYDIVE_TEST_EXECUTABLE=/path/to/open-skydive` to run desktop and X11 checks against an extracted Linux package.

## Voice replay on the practice canvas {#single-model-voice-replay}

Install the local speech pack (`npm run voice:install`) and FFmpeg with Flite, then generate a synthetic command clip with leading silence for decoder warmup:

```sh
mkdir -p out
ffmpeg -f lavfi -i "flite=text='Click Sunset':voice=rms" -af 'adelay=5400:all=1,apad=pad_dur=5' -ar 16000 -ac 1 out/sunset.wav
npm run test:single-brain -- --audio out/sunset.wav --baseline
npm run test:single-brain -- --audio out/sunset.wav
```

To run with a live DeepSeek Vision key in `.env`:

```sh
npm run test:single-brain -- --audio out/sunset.wav --env .env --brain single
npm run test:single-brain -- --audio out/sunset.wav --env .env --brain dual
```

## Voice control of a separate Chromium browser {#voice-control-of-a-separate-chromium-browser}

[`tools/benchmark-browser.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-browser.mjs) launches Chromium and Open Skydive in separate disposable profiles on a private 1440 × 900 Xvfb display. Only `--probe` skips model calls; `--brain single` and `--brain dual` make billable vision requests.

```sh
mkdir -p out
export CHROMIUM=/absolute/path/to/chrome
ffmpeg -f lavfi -i "flite=text='Click on Active then click on Completed then click on All':voice=rms" \
  -af 'adelay=1300:all=1,apad=pad_dur=2' -ar 16000 -ac 1 out/todos.wav

browser_trial() {
  xvfb-run -a -s "-screen 0 1440x900x24" sh -c '
    xcompmgr -n &
    SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/benchmark-browser.mjs --browser "$CHROMIUM" "$@"
  ' sh "$@"
}

browser_trial --task todos --probe
browser_trial --task todos --env .env --audio out/todos.wav --brain single --record out/single.mp4
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider valen --record out/dual.mp4
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider planner
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider jev
```

Use `--task settings --sequence Appearance,Performance,System` for Chrome Settings navigation, `--typed` for text-submitted multi-step checks, and `--disturbance clock|refresh|dialog` on a local TodoMVC snapshot to verify disturbance handling.

## DeepSeek screenshot and OCR comparison {#deepseek-screenshot-and-ocr-comparison}

Generate a synthetic button frame and compare direct JPEG vision vs local Tesseract OCR text with `DEEPSEEK_API_KEY`:

```sh
mkdir -p out
ffmpeg -f lavfi -i "color=c=0xeff3f9:s=1000x600,drawbox=x=80:y=240:w=390:h=150:c=0x2156bf:t=fill,drawbox=x=530:y=240:w=390:h=150:c=0x2156bf:t=fill,drawtext=text='Morning slot':x=140:y=290:fontsize=42:fontcolor=white,drawtext=text='Evening slot':x=590:y=290:fontsize=42:fontcolor=white" -frames:v 1 -threads 1 -q:v 2 out/slots.jpg
node tools/benchmark-deepseek-input.mjs --env .env --image out/slots.jpg --rounds 4
```

## Reproduce desktop workflow & browser recordings

- **Workshop agenda (voice + takeover, offline):**

```sh
mkdir -p out
ffmpeg -f lavfi -i 'flite=text=Click morning slot:voice=rms' \
  -af 'adelay=500,apad=pad_dur=3,atempo=0.94' -ar 16000 -ac 1 out/agenda.wav
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run demo:workflow -- agenda'
```

- **Cross-window supplier quotes (OCR + DeepSeek text):**

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY SKYDIVE_TEST_MODEL=1 npm run demo:workflow -- quotes'
```

- **Chromium field-guide search (local, no remote model):**

```sh
npx playwright-core install chromium
xvfb-run -a -s "-screen 0 1280x800x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/demo-native.mjs'
```

Export `SKYDIVE_DEMO_LANG=zh` before launching to record the Chinese version. Full harness flags and ASR alignment scripts are documented in [`docs/testing.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/testing.md).
