---
title: "Quick start & voice demos"
description: "Try Open Skydive offline in one minute, control a browser without an API key, set up local speech and repeat the desktop voice demos."
---

# Quick start & voice demos

## 1. Try it offline in a minute

**No account, API key, speech pack or desktop permissions needed.** Launch **Open Skydive 0.6.1** and click **Try the demo** — watch the canvas change colors, rename the poster to Golden Hour and circle the favorite button — or choose **Open practice canvas** to try your own commands. You can also open the [online interactive canvas](pathname:///open-skydive/demo/) or download the [standalone offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive.html) (in-page exercises only).

![Welcome with the demo, speech setup and desktop connection options](/img/open-skydive/launch-en.png)

1. **Poster.** Open **♫ Moon Beat → Poster**, paste this command and press **Enter**:

   ```text
   Make the poster butter yellow, move the date to August 24, and put the sticker on the record
   ```

   Check the yellow background, **08.24** and the sticker on the record. Click **Export** to save an editable `.excalidraw` file, or **×** to return. This exercise uses local rules ([watch the first-run recording](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/first-run-en.mp4?raw=true)).

2. **Seats.** Open **Seats** and enter `Two seats near the front`. Then enter `Three seats in row C` and check that the selection moves from **A4–A5** to **C4–C6**.

## 2. Control a browser without an API key

1. Download the [sample field guide](https://github.com/Valen-Team/open-skydive/blob/main/docs/field-guide.html?raw=true) and open it in a browser on your primary display.
2. In the desktop app, choose **Control desktop → Select area** and drag around the page. Choose **Local commands**, turn off **Guide only** and click **Enable desktop**.
3. Click the page to focus it. Enter `find then type "Sunset Ridge"` in the floating bar and press **Enter**.
4. Check the target window, then **Approve** the Find shortcut and text separately. Look for “Sunset Ridge” highlighted beside **17:40**.

**Selection and takeover rules:** The selection limits screenshots, OCR and pointer targets, while keystrokes go to the currently focused window. Choose **Cancel** for a wrong target. Move the mouse to pause, then click **Resume**. Press **Esc** once to stop the task and mute the mic, or **Esc twice within one second** to exit desktop control. Completed actions stay in effect.

**Direct browser URLs:** With desktop control and local shortcuts enabled, an explicit request such as `Open https://example.com in Edge` sends that URL straight to the installed browser without asking a vision model to locate the address bar. Model-proposed clicks and typing still follow your review settings.

## 3. Local shortcuts and optional speech

**Local shortcuts** run without a model call in local mode or with a non-vision shortcut match: exact commands such as `scroll down`, `a little more` (within 15 seconds of a scroll), `new tab`, `find on page`, `next tab` and `mark 500,500` execute locally. With **Find labels with local OCR** enabled (Tesseract on PATH; set `SKYDIVE_OCR_LANG=eng+chi_sim` for Simplified Chinese), explicit quoted labels such as `circle "Save note"` or `click "Save note"` also resolve locally and re-verify the label after moving the pointer.

**Optional English and Mandarin speech:** From **Welcome**, choose **Set up speech → Download · 134 MB**. The installer downloads and SHA-256 verifies the [Sherpa ONNX English + Mandarin model](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models). Pick an input device if needed and click **Test mic**, allow access and speak — the meter checks volume locally and stops after six seconds. Select **Try the practice canvas**, click the mic and say a command; click the waveform to stop. Audio stays local. With duplex streaming enabled, scrolling can start as you finish saying “Scroll down, then circle the start time”, and both English and Mandarin commands support mid-sentence pauses and self-corrections. Skip speech setup if you prefer typing.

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

- **Window won't respond:** macOS requires **Accessibility** and **Screen Recording** under Privacy & Security. Use a non-elevated window on Windows. Linux needs X11, `libX11` and `libXtst` (use the practice canvas on Wayland).
- **Connection fails:** Check network access, the API key, quota and model permissions. If a compatible service passes a text test but vision tasks fail, verify image input and JSON output on `/v1/responses`.
- **Wrong target:** Narrow the selection with **Select area** while keeping nearby labels visible.
- **Speech download fails:** Downloads use GitHub directly by default. Set `SKYDIVE_GITHUB_MIRRORS=auto` or follow the [offline speech pack instructions](/open-skydive/start/packaging/#optional-speech-pack).
