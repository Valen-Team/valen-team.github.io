---
title: "Quick start & voice demos"
description: "Try Open Skydive offline in one minute, control a browser without an API key, set up local speech and repeat the desktop voice demos."
---

# Quick start & voice demos

## 1. Try it offline in a minute

**No account, API key, speech pack or desktop permissions needed.** Launch **Open Skydive 0.6.2** and click **Try the demo** — watch the canvas change colors, rename the poster to Golden Hour and circle the favorite button — or choose **Open practice canvas** to try your own commands. You can also open the [online interactive canvas](pathname:///open-skydive/demo/) or download the [standalone offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/open-skydive.html) (in-page exercises only).

![Welcome with the demo, speech setup and desktop connection options](/img/open-skydive/launch-en.png)

1. **Poster.** Open **♫ Moon Beat → Poster**, paste this command and press **Enter**:

   ```text
   Make the poster butter yellow, move the date to August 24, and put the sticker on the record
   ```

   Check the yellow background, **08.24** and the sticker on the record. Click **Export** to save an editable `.excalidraw` file, or **×** to return. This exercise uses local rules ([watch the first-run recording](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/first-run-en.mp4?raw=true)).

2. **Seats.** Open **Seats** and enter `Two seats near the front`. Then enter `Three seats in row C` and check that the selection moves from **A4–A5** to **C4–C6**.

## 2. Control a browser without an API key

Use macOS, Windows or Linux X11 for this keyboard exercise ([Wayland](/open-skydive/start/packaging/#linux) does not support keyboard injection).

1. Download the [sample field guide](https://github.com/Valen-Team/open-skydive/blob/main/docs/field-guide.html?raw=true) and open it in a browser.
2. In the desktop app, click **Control desktop**. Choose **Target display** if you have multiple monitors (**Display** on Welcome), then click **Select area** and drag around the page (if a display cannot be matched uniquely, select it again). Choose **Local commands**, turn off **Guide only** and click **Enable desktop**.
3. Click the page to focus it. Enter `find then type "Sunset Ridge"` in the floating bar and press **Enter**.
4. Check the target window, then **Approve** the Find shortcut and text separately. Look for “Sunset Ridge” highlighted beside **17:40**.

**Virtual pointer, focus and takeover:**

- The selected display or region limits screenshots, OCR and pointer targets, while keystrokes go to the currently focused window (a real click can change focus). If a tracked window moves outside the shared display or region on macOS, Windows or X11, Open Skydive stops and asks you to select it again.
- During planning, a **blue pointer** on a transparent overlay previews the target while you keep control of your mouse. On macOS, Windows and X11, clicking briefly borrows the system pointer and returns it only if you haven't taken over.
- Small mouse movements during planning are ignored by default; turn on **Move mouse to take over** to interrupt by moving the mouse while planning.
- Press **Esc** once to interrupt the task and stop listening and playback, or **Esc twice within one second** to exit desktop control. Completed actions stay in effect.

**Direct browser URLs:** With desktop control and local shortcuts enabled, an explicit request such as `Open https://example.com in Edge` sends that URL straight to the installed browser without asking a vision model to locate the address bar. Model-proposed clicks and typing still follow your [approval tier](/open-skydive/start/models-and-privacy/#approval).

## 3. Local shortcuts, speech, offline TTS & tray

**Local shortcuts** run without a model call in local mode or with a non-vision shortcut match: exact commands such as `scroll down`, `a little more` (within 15 seconds of a scroll), `new tab`, `find on page`, `next tab` and `mark 500,500` execute locally. With **Find labels with local OCR** enabled (Tesseract on PATH; set `SKYDIVE_OCR_LANG=eng+chi_sim` for Simplified Chinese), explicit quoted labels such as `circle "Save note"` or `click "Save note"` also resolve locally and re-verify the label after moving the pointer.

**Local English and Mandarin speech:** From **Welcome**, choose **Set up speech → Download · 134 MB**. The installer downloads and SHA-256 verifies the [Sherpa ONNX English + Mandarin model](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models). Pick an input device if needed and click **Test mic** for a 6-second local volume check. Once the speech pack is installed, click **Start test** and read the suggested phrase to verify the local transcript (stops after 12 seconds, keeps audio on device and runs no commands). With duplex streaming enabled, scrolling can start as you finish saying “Scroll down, then circle the start time”, and both English and Mandarin commands support mid-sentence pauses and self-corrections. Skip speech setup if you prefer typing.

- **Speech warmup:** **Speech and action options → Preload local speech while ready** loads the installed recognizer in the background without opening the mic (disable there or launch with `SKYDIVE_SPEECH_WARMUP=0`).
- **Local offline voice playback (off by default):** Enable under **Speech and action options** for short completion, interruption and approval prompts. Speaker mode pauses mic input during playback; enable **Headphone mode** with headphones to interrupt by speaking (**Esc** and **Stop speaking** also stop playback).
- **Tray & in-panel push-to-talk (off by default):** Under **Tray & startup**, **Keep in system tray when closed** stops active tasks, mic input, capture, Gemini Live, offline playback and desktop bridge access when hidden; reopening requires fresh screen consent (**Start listening when revealed** and macOS/Windows **Start silently at login** are separate opt-ins). Under **Speech and action options → Voice trigger**, choose **In-panel push-to-talk (PTT)** to hold the panel mic button (or focus it and hold **Space**) and release to submit.

If GitHub downloads are slow, set `SKYDIVE_GITHUB_MIRRORS=auto` before launch or install offline — see [Optional speech pack](/open-skydive/start/packaging/#optional-speech-pack).

## 4. Repeat the desktop voice demos

[View the timestamped commands and action counts](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/voice-commands.md). For the first two recordings, use the [current source](/open-skydive/start/models-and-privacy/#run-from-source), English menus and Tesseract with English data. Select the app window as in section 2, enable **Find labels with local OCR** under **Speech and action options**, turn off **Guide only**, drag the floating bar to the bottom right and start the microphone.

### Edit a PPTX in LibreOffice Impress

[Watch the recording](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/impress-voice.mp4?raw=true) — open a copy of [Studio.pptx](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Studio.pptx?raw=true) in LibreOffice Impress and focus the first slide.

1. Say `Press tab, then press enter, then select all`. With the title selected, say `Type chasing light, then page down`.
2. Use **Slide → Move → Slide Down** to move the hiker after the lake (check the highlighted item, as menu order varies by version).
3. Edit the remaining titles, save and start the slide show from the beginning. Say `Page down` to advance and compare with [Chasing-light.pptx](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Chasing-light.pptx?raw=true).

### Export a JupyterLab report

[Watch the recording](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/jupyter-voice.mp4?raw=true) — download [Study.ipynb](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Study.ipynb?raw=true) into an empty directory (requires `pandas` and `matplotlib`; the recording uses `Stocks.csv` from Matplotlib 3.10.1).

1. Expand and review the helper cell at the top, then run it if you trust the code. Click the left margin of cell `# 01`.
2. Say `Press up then press enter then select all`, followed by `Type market review, then click run, then press down, then press enter`.
3. Say `Click Run, then click Run Selected Cell` to load the data. In the empty cell, say `Press enter, then type prices, then click run, then press down, then press enter`. Check that the variable is lowercase `prices`.
4. Run the remaining cells one at a time until two charts and **Saved** appear. Open `Report.html` and compare with the [recorded export](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Report.html?raw=true).

### Calculate averages in LibreOffice Calc

[Watch the recording](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/calc-averages.mp4?raw=true) — choose **DeepSeek Vision** in **Single** mode, open [browser-timings.xlsx](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/browser-timings.xlsx?raw=true) and select **B12**. Try:

1. `Calculate the average time for Single in the selected cell`
2. `Press Right once and finish the task`
3. Check that **C12** is selected, then say `Calculate the average time for Dual in the selected cell`

Look for `=AVERAGE(B6:B11)` and `=AVERAGE(C6:C11)` (**5665.33** and **5650.67** ms across the [12 packaged browser trials](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/native-browser.json)).

## Earlier workflow recordings (v0.3.0)

- **Compare quotes across windows (25 s):** check four suppliers against a two-day deadline and a \$400 limit using local OCR and DeepSeek ([edited clip](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-en.mp4) · [unedited capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-full.mp4)).
- **Change a booking before saving (26 s):** interrupt a morning workshop save mid-flow and switch to the 30-seat evening session ([edited clip](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-en.mp4) · [unedited capture](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-full.mp4)).

See [Testing & demos](/open-skydive/reference/testing/) for reproduction scripts.

## Troubleshooting

- **Window won't respond:** macOS requires **Accessibility** and **Screen Recording** under Privacy & Security. Use a non-elevated target window on Windows. On Linux, use **X11** (`libX11`, `libXtst`) for full desktop control; see [Linux X11, Wayland & AppImage](/open-skydive/start/packaging/#linux).
- **Connection fails or local model rejected:** Check network access, the API key, quota and model permissions. Local Ollama / LM Studio models must pass the built-in blue-square vision probe (text-only models are rejected).
- **Codex account unavailable:** Confirm Open Skydive can find the signed-in `codex` CLI (set `SKYDIVE_CODEX_PATH` in the launch environment if needed). Planning is blocked if read-only isolation cannot be verified.
- **Wrong target:** Narrow the selection with **Select area** while keeping nearby labels visible.
- **Speech download fails:** Downloads use GitHub directly by default. Set `SKYDIVE_GITHUB_MIRRORS=auto` or follow the [offline speech pack instructions](/open-skydive/start/packaging/#optional-speech-pack).
