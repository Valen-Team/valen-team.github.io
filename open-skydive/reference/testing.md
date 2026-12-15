---
title: "Testing & demos"
description: "Run automated unit, UI, desktop and isolated X11 suites, and reproduce the v0.3.0 workflow and browser search recordings."
---

# Testing & demos

Use Node 22.12+ (or Node 24) and run `npm ci` followed by `npx install-electron`. Desktop tests use a temporary profile, and the browser build is a standalone HTML document with no remote dependencies.

## Automated test suite

| Command | Coverage |
| --- | --- |
| `npm test` | Validation, cancellation, replay protection, provider isolation, OCR and Realtime events |
| `npm run build:demo` | Rebuilds standalone HTML under `out/` (append `-- --docs` to refresh README downloads) |
| `npx playwright-core install chromium && npm run test:ui` | English and Chinese UI, desktop and narrow viewports, guide mode and takeover |
| `npm run test:desktop` | Electron practice canvas and annotation layer |
| `npm run test:setup` | Session-only connection, invalid URL rejection, mode selection, key isolation and clearing |
| `npm run benchmark:x11` | [Approval-to-click latency](/open-skydive/reference/performance/) on a private 1440 × 900 Xvfb display |
| `npm run benchmark:speech -- FILE.wav` | Compare speech endpoints for the same PCM recording |
| `SKYDIVE_TEST_WAV=/path/to/command.wav npm run test:desktop` | Simulated microphone test after installing the local voice pack |
| `SKYDIVE_TEST_MODEL=1 npm run test:desktop` | Live model decision and verification on the practice canvas |
| `SKYDIVE_TEST_MODEL=1 node tools/benchmark.mjs 5` | Two-provider [action latency comparison](/open-skydive/reference/benchmark/) |

## Isolated X11 native test

Install `Xvfb`, `xauth`, `xdotool`, `libXtst` and a compositor (`xcompmgr`). Always run on a dedicated empty display because it moves the pointer, types into a test window and exercises the clipboard:

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run test:x11'
```

- Add `SKYDIVE_TEST_OCR=1` to verify decoy-target rejection and re-verification after pointer movement.
- Set `SKYDIVE_TEST_EXECUTABLE` to the absolute path of an extracted Linux binary to run checks against the packaged distribution.

## Reproduce the v0.3.0 desktop workflows

Requires an empty 1440 × 900 Xvfb display, `xcompmgr`, `xdotool`, Tesseract with English data, FFmpeg (`x11grab`, `libx264`, `flite`) and `npm run voice:install`.

### Workshop agenda (voice + takeover, offline)

```sh
mkdir -p out
ffmpeg -f lavfi -i 'flite=text=Click morning slot:voice=rms' \
  -af 'adelay=500,apad=pad_dur=3,atempo=0.94' -ar 16000 -ac 1 out/agenda.wav
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run demo:workflow -- agenda'
```

To mux the voice clip aligned to the recorded microphone event:

```sh
delay=$(node -p "require('./out/workflows/agenda-run.json').events.find(e => e.event==='microphone').ms")
ffmpeg -i out/workflows/agenda-raw.mp4 -i out/agenda.wav \
  -filter_complex "[1:a]adelay=$delay,apad[a]" -map 0:v -map '[a]' \
  -c:v copy -c:a aac -b:a 96k -shortest -movflags +faststart out/agenda.mp4
```

### Cross-window supplier quotes (OCR + DeepSeek)

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY SKYDIVE_TEST_MODEL=1 npm run demo:workflow -- quotes'
```

In the published v0.3.0 recording, the workflow completed **8 actions in 17.70 seconds** (10,303 provider-reported tokens) with independent draft verification before and after Save.

## Reproduce the Chromium search recording

Runs Chromium in a separate process on a private 1280 × 800 display using [`tools/demo-native.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/demo-native.mjs) without any remote model:

```sh
npx playwright-core install chromium
xvfb-run -a -s "-screen 0 1280x800x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/demo-native.mjs'
```

Export `SKYDIVE_DEMO_LANG=zh` before launch for the Chinese recording.
