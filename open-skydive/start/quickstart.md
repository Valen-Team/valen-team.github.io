---
title: "Quick start & voice demos"
description: "Try Open Skydive v0.6.7 offline in one minute, use the floating capsule and Skywing companion, run a keyless desktop scroll trial, edit office documents locally, use offline 1–48 control numbers, bundled local speech, point and speak, global push-to-talk, guided walkthroughs and desktop voice demos."
---

# Quick start & voice demos

## 1. Try it offline in a minute

**No account, API key, speech download or desktop permissions needed.** Launch **Open Skydive 0.6.7** and click **Try the demo** — watch the canvas change colors, rename the poster to Golden Hour and circle the favorite button — or choose **Open practice canvas** to try your own commands. You can also open the [online interactive canvas](pathname:///open-skydive/demo/) or download the [standalone offline HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive.html) (in-page exercises only). Switch between English, Simplified Chinese, Spanish and Brazilian Portuguese directly from the header.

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

**Floating capsule, Skywing, local document tools & desktop controls (v0.6.6+):**

- **Floating capsule, step drawer & Skywing companion:** Narrow the bar into a compact floating capsule showing live status, partial transcripts, inline approvals and a one-click **Stop** button; open the step progress drawer to inspect history, or enable the optional illustrated **Skywing** companion (light/dark themes, pointer avoidance and click-through).
- **Local document & calendar tools:** Install the optional isolated Python runtime in **Settings** to inspect and edit Excel/CSV, Word, PowerPoint and PDF files locally—changes are previewed and saved as a new copy without touching originals. Extract calendar and reminder drafts and export `.ics` files (or write to macOS Calendar/Reminders after confirmation).
- **Keyless real-desktop trial:** Choose **Try on your real desktop — no account** on Welcome. Step 1 (**Preview first: scroll down a little**) draws the blue virtual pointer, trajectory arrow and summary on the transparent overlay with zero OS mouse, keyboard, clipboard, external link or network activity and no Accessibility permission. Step 2 (**Run for real**) checks permissions and target window bounds only when you run one reversible scroll (with **Scroll back up (undo)** right beside it).
- **Offline control numbers & by-name targeting:** Enable **Allow local control reading (Accessibility)** in Settings (kept strictly separate from model AX sharing). Say `show numbers` or press `CommandOrControl+Shift+G` to number up to `48` visible interactive controls in reading order and click by number or by name offline. Duplicate names (for example two `Save` buttons in different panels) prompt disambiguation with parent-panel context. Foreground focus changes, scrolling, scope changes or pressing **Esc** invalidate numbers immediately, and targets adjacent to password fields always require confirmation.
- **Point and speak:** With **Allow local control reading (Accessibility)** and global push-to-talk enabled, point at a named control in the foreground window, hold the global shortcut, say “click this” (or point at a source, say “drag this there” and move to the destination before releasing), and keep the pointer still until the review appears. Uses no screenshots or model calls; even Turbo asks before clicking.
- **Desktop slash commands & workflows:** Use `/budget calls|usd` to cap model calls or cost per task, `/undo` to revert the last verified macOS scroll or layout change, `/watch` for one-time local OCR status alerts, `/window` to preview and mask a single window, `/handoff` to send a masked error crop to Codex, `/dictate` for literal macOS hold-to-dictate, `/ask` / `/rewrite` for selected text, `/app` for offline macOS window layout, `/prefs` for per-app text preferences, `show grid` for recursive 1–9 grid aiming, and **Record demonstration** in the Workflows panel to record manual clicks into editable workflow drafts.

## 3. Local shortcuts, speech, global PTT, walkthroughs & workflows

**Local shortcuts** run without a model call in local mode or with a non-vision shortcut match: exact commands such as `scroll down`, `a little more` (within 15 seconds of a scroll), `new tab`, `find on page`, `next tab` and `mark 500,500` execute locally. With **Find labels with local OCR** enabled (Tesseract on PATH; set `SKYDIVE_OCR_LANG=eng+chi_sim` for Simplified Chinese), explicit quoted labels such as `circle "Save note"` or `click "Save note"` also resolve locally and re-verify the label after moving the pointer.

**Bundled English/Mandarin speech & optional packs:** **v0.6.7** release installers bundle the `134 MB` Apache-2.0 [Sherpa ONNX English + Mandarin streaming Zipformer pack](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models) so offline voice works immediately without internet access (you can also use **Import archive** for a local `.tar.bz2`). Pick an input device if needed and click **Test mic** for a 6-second local volume check, then **Start test** to verify local transcription against a suggested phrase (stops after 12 seconds, keeps audio on device and runs no commands). Under **Offline speech pack**, you can also download (with pause/resume) or import the optional **High-accuracy · Qwen3-ASR 0.6B + VAD (838 MB · Apache-2.0)** pack (`auto`, `zh`, `en`, `hi`, `pl` with pinyin hotwords) or **Multilingual · Whisper Base + VAD (198 MB · MIT)** pack (`bn`, `hi`, `pl`, `pt`, `auto`), both using VAD-segmented offline decoding (`streaming: false`). Skip speech setup if you prefer typing.

- **Speech warmup:** **Speech and action options → Preload local speech while ready** loads the installed recognizer in the background without opening the mic (disable there or launch with `SKYDIVE_SPEECH_WARMUP=0`).
- **Local offline voice playback (off by default):** Enable under **Speech and action options** for short completion, interruption and approval prompts. Speaker mode pauses mic input during playback; enable **Headphone mode** with headphones to interrupt by speaking (**Esc** and **Stop speaking** also stop playback).
- **Tray, global push-to-talk & customizable shortcuts (off by default):** Under **Tray & startup**, **Keep in system tray when closed** stops active tasks, mic input, capture, Live Voice, offline playback and desktop bridge access when hidden; reopening requires fresh screen consent (**Start listening when revealed** and macOS/Windows **Start silently at login** are separate opt-ins). Under **Speech and action options → Voice trigger**, choose **In-panel push-to-talk (PTT)** (hold the panel mic button or **Space**) or opt into **Enable global push-to-talk (no focus steal)** to hold and speak from any app (defaults: `CommandOrControl+Shift+Space` on macOS/Linux X11, `CommandOrControl+Alt+Space` on Windows; `Alt+Space` / `Alt+Shift+Space` toggle voice; `Alt+Shift+X` emergency stop; `CommandOrControl+Shift+G` control numbers). Single-key, Shift-only and reserved system/clipboard shortcuts are rejected; `Esc`, lock screen, sleep or a 60-second timeout cancels automatically (Wayland degrades to in-panel PTT or toggle listening). If shortcuts conflict, check the assignments shown in Settings after saving.
- **Guided walkthroughs (`Guide only`):** Turn on **Guide only** with a vision model to follow step-by-step highlights (**Read-only observation — never clicks or types**). Open Skydive waits for visible screen progress (**Your turn — waiting for visible change**), supports **Resume guide** after pausing, and stops on scope change.
- **Parameterized saved workflows:** Click **Save as workflow** after finishing a task (or **Workflows → Save last task**) to preview semantic steps with `{{param}}` placeholders, and use **Import JSON** / **Export all** to transfer workflows. Review text for sensitive details before saving or sharing. Replays re-anchor controls semantically, prompt disambiguation on duplicate names, and still require confirmation on send or destructive steps even under **Turbo**.
- **Experimental background browser search (off by default):** Enable **Experimental background browser search** in Settings. Every lookup prompts **Approve background search** with the exact domain and query, runs read-only in an isolated signed-out temporary browser without stealing focus or touching the clipboard, stops safely on CAPTCHAs, login walls, unapproved redirects, downloads or form POSTs, and never falls back to foreground input.

If GitHub downloads for the optional multilingual pack or Codex component are slow, set `SKYDIVE_GITHUB_MIRRORS=auto` before launch or install offline — see [Speech packs & offline boundaries](/open-skydive/start/packaging/#optional-speech-pack).

### Pause, ask and continue {#recovery}

1. During a live task, interrupt and ask “What did you just click?” The app answers without resuming the task.
2. Check the goal and pending action in the floating bar. Choose **Continue**, **Revise** or **Stop**, or follow the voice prompt. If an action may have partially completed, inspect the screen before giving another instruction.
3. When you continue, check the proposed action against the new screen observation. After a correction, confirm that the target matches your latest instruction.

**Interrupted typing on Windows** uses a separate opt-in check outside live sessions. When approving a single text entry into a supported empty field, allow local verification. After a takeover, select **Resume**. If all the text is present, nothing is retyped. If only an exact prefix is present, review and approve the missing suffix. If the field has changed or cannot be verified, stop the task and check the text yourself. [Supported fields and limits](https://github.com/Valen-Team/open-skydive/blob/v0.6.7/docs/windows-input-verifier.md).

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

- **Window won't respond:** On macOS, use the guided first-launch prompt or **System & permission check** (with native permission prompts and per-permission reauthorization) to grant **Accessibility** and **Screen Recording** under Privacy & Security. Use a non-elevated target window on Windows. On Linux, use **X11** (`libX11`, `libXtst`) for full desktop control; see [Linux X11, Wayland & AppImage](/open-skydive/start/packaging/#linux).
- **Connection fails or local model rejected:** Check network access, the API key, quota and model permissions. Local Ollama / LM Studio models must pass the built-in blue-square vision probe (text-only models are rejected).
- **Codex works in Terminal but Open Skydive can't find it on macOS:** Quit Open Skydive with **⌘Q**. In the shell where `codex --version` works, run `open -a "Open Skydive" --env "PATH=$PATH" --env "SKYDIVE_CODEX_PATH=$(command -v codex)"`, then click **Refresh status**.
- **Codex account unavailable:** Confirm the CLI is signed in (or use **Use ChatGPT account → Prepare official sign-in component**). Set `SKYDIVE_CODEX_PATH` in the launch environment if needed. Planning is blocked if read-only isolation cannot be verified.
- **Wrong target:** Narrow the selection with **Select area** while keeping nearby labels visible.
- **Speech download fails:** Downloads use GitHub directly by default. Set `SKYDIVE_GITHUB_MIRRORS=auto` or follow the [offline speech pack instructions](/open-skydive/start/packaging/#optional-speech-pack).
