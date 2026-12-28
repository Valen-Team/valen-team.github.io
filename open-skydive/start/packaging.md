---
title: "Packages & permissions"
description: "Install Open Skydive v0.6.7 (with bundled 134 MB offline speech and optional 838 MB Qwen3-ASR 0.6B / 198 MB Whisper packs) on macOS, Windows and Linux (X11 & Wayland portal), use one-line terminal scripts, Homebrew or unified idle updates, verify SHA-256 checksums, configure optional speech/Codex downloads and build installers from source."
---

# Packages & permissions (v0.6.7)

Download the installer and matching `.sha256` file from the [v0.6.7 release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7). Desktop packages bundle Electron, the native input driver, the speech recognition runtime and the `134 MB` Apache-2.0 offline Mandarin/English speech pack. Launch the app and click **Try the demo**, **Try on your real desktop — no account** or **Open practice canvas** without an API key, microphone or separate Node.js installation.

| System | Download | Install and launch |
| --- | --- | --- |
| Apple silicon Mac | [`Open-Skydive-0.6.7-mac-arm64.dmg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.dmg) or [`Open-Skydive-0.6.7-mac-arm64.pkg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.pkg) | Both Apple silicon installers (DMG and PKG) are signed with Developer ID and notarized by Apple. See [first launch](#macos-first-launch). |
| Windows x64 | [`Open-Skydive-0.6.7-windows-x64.exe`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-windows-x64.exe) | Run under your user account. Installs to `%LOCALAPPDATA%\Programs\Open Skydive` and launches from **Start → Open Skydive**. Uninstall through **Installed apps** or Start. Windows SmartScreen may flag the unsigned installer — verify SHA-256 first, then choose **More info → Run anyway**. |
| Debian or Ubuntu x64 | [`open-skydive_0.6.7_amd64.deb`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive_0.6.7_amd64.deb) | Open with your package manager or run `sudo apt install ./open-skydive_0.6.7_amd64.deb`. Launch from the applications menu or run `open-skydive`. |
| Linux x64, portable | [`open-skydive-linux-x64.tar.gz`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive-linux-x64.tar.gz) | [Extract and launch](#portable-linux) as your regular desktop user with the checksum from the same release. |

## Verify SHA-256 checksums

Fetch the matching `.sha256` file (or [`SHA256SUMS.txt`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt)) from the same release and stop if the digest differs:

- **macOS:** `shasum -a 256 -c Open-Skydive-0.6.7-mac-arm64.dmg.sha256` (or `.pkg.sha256`)
- **Windows PowerShell:** compare `(Get-FileHash .\Open-Skydive-0.6.7-windows-x64.exe -Algorithm SHA256).Hash` with the first field of `Get-Content .\Open-Skydive-0.6.7-windows-x64.exe.sha256`
- **Linux:** `sha256sum -c open-skydive_0.6.7_amd64.deb.sha256`

## One-line install, Homebrew & updates {#one-line-install}

You can also install from the terminal. Both scripts verify the release manifest and SHA-256 digest before installing:

- **macOS or Linux:** `curl -fsSL https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.sh | sh` (pass `-s -- --deb` on Debian or Ubuntu to install the `.deb` package instead of `~/.local/opt/open-skydive`).
- **macOS Homebrew:** `brew tap valen-team/skydive https://github.com/Valen-Team/open-skydive && brew install --cask valen-team/skydive/open-skydive` Homebrew installs the version in the [cask](https://github.com/Valen-Team/open-skydive/blob/main/Casks/open-skydive.rb).
- **Windows PowerShell:** `irm https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.ps1 | iex`
- **In-app updates (v0.6.6+):** Choose **Settings → Check for updates** for a manual check. Starting in v0.6.6, installed Apple silicon, Windows x64 and Linux x64 builds check GitHub Releases automatically by default when idle (preserving any saved preference). When an update is available, choose **Update and restart**, postpone 24 hours (**Later**), or **Skip this version**. Installed Mac builds verify Developer ID, app identifier and version before applying; Ubuntu `/opt/open-skydive` DEB upgrades verify against the official GitHub manifest and prompt for system authorization via APT. Read-only copies or apps launched from a DMG link to the release page. Upgrading from v0.6.5 requires installing v0.6.6 manually on Mac/Ubuntu DEB, or choosing **Check for updates → View release** on Windows.

## Code signing policy {#code-signing-policy}

The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Windows may warn or block installation. Check [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) before opening it. The digest verifies file integrity only. It cannot identify the publisher.

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Windows release installers are built directly from the public repository via [GitHub Actions](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) without local developer builds.

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** See [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy). This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

## macOS first launch {#macos-first-launch}

Open the DMG and drag **Open Skydive** to **Applications**, or run the signed PKG. Launch the app from **Applications**. If macOS blocks it, check the download source and checksum before trying again.

Grant **Accessibility** for desktop input and **Screen Recording** for capture. Grant **Microphone** only if you use voice input. You can also [practice in your browser](pathname:///open-skydive/demo/) without these permissions.

## Portable Linux {#portable-linux}

Requires a glibc x64 desktop with Electron system libraries and working Chromium sandbox support. In a fresh directory containing both downloads:

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

Keep the extracted files together. If your distribution restricts user-namespace sandboxing, install the `.deb` package on Debian/Ubuntu, which configures Chromium's sandbox helper.

## Installer checks & OS permissions

The [installer CI workflow](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) verifies package hashes, launches the app from the Mac DMG and installed PKG, installs and uninstalls the Windows EXE, checks the Debian package on Ubuntu with Chromium sandboxing enabled, and exercises the portable Linux app in an isolated X11 session.

<a id="linux"></a>

- **Linux X11 & Wayland:** **X11** with `libX11` and `libXtst` is the verified path for full desktop control. **Wayland** uses XDG Desktop Portal (install a desktop portal backend, Python 3 and PyGObject; add GStreamer + the PipeWire plugin for direct PipeWire capture): by default only ScreenCast is requested for annotations, pointer control additionally requires a verified global stop shortcut and RemoteDesktop pointer permission, keyboard injection and cursor return are disabled, and `SKYDIVE_WAYLAND_PORTAL=0` disables the portal (with no XWayland fallback).
- **macOS input:** v0.6.3 adds a guided first launch with native permission prompts, live Accessibility status refresh after changes and per-permission reauthorization. Grant **Accessibility** for input/local control reading, **Screen Recording** for capture and **Microphone** only when using speech (use **System & permission check** inside the app to inspect permissions; capture is blocked automatically while the screen is locked).
- **Windows input:** v0.5.0–v0.6.3 harden high-DPI and multi-display capture (stopping safely if a tracked window moves across displays or the target display cannot be identified), virtual-desktop `SendInput` pointer moves/drags with cursor borrow/return, UIPI takeover preservation, focus restoration, subprocess handling and read-only Windows UIA control reading (physical Windows host verification pending). Target non-elevated windows and start in **Guide only** on a test document when testing live control. In v0.6.4, the approval panel handles focus changes on scaled displays. See [interrupted typing](/open-skydive/start/quickstart/#recovery) for local verification on supported Windows controls.
- **Local OCR:** requires Tesseract on PATH with English data; for English + Simplified Chinese, install both packs and set `SKYDIVE_OCR_LANG=eng+chi_sim` before launch.
- **Remote & local models:** choose **Connect your desktop** for the 4-intent setup (**Use ChatGPT account**, **Use API Key** for OpenAI / DeepSeek / Gemini 4 / Claude / OpenRouter / NVIDIA NIM, **Connect local service** for Ollama / LM Studio discovery, or **Custom endpoint** for Responses or Chat Completions) and test the connection before sharing your screen. Remove any saved connection inside the app before uninstalling if you want to clear it (the Windows uninstaller leaves user data and speech files in place).

## Speech packs & offline boundaries {#optional-speech-pack}

- **Bundled Mandarin & English streaming pack (`134 MB`, Apache-2.0):** `sherpa-onnx-x-asr-160ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05` (pinned SHA-256 `8a6fca056e1a342546edd78be4d50274e2c01898e7b8ae8fc336f6410319c399`). Starting in **v0.6.3**, tagged release installers bundle only the inference-required model artifacts plus the Apache-2.0 notice and license so offline Mandarin/English speech works immediately without internet access. You can also use **Import archive** in Settings to verify and install a local `.tar.bz2` archive offline.
- **Optional multilingual pack (`198 MB`, MIT):** `sherpa-onnx-whisper-base` (pinned SHA-256 `911b2083efd7c0dca2ac3b358b75222660dc09fb716d64fbfc417ba6c99ff3de`) paired with `silero_vad.onnx` (`644 KB`, MIT, pinned SHA-256 `9e2449e1087496d8d4caba907f23e0bd3f78d91fa552479bb9c23ac09cbb1fd6`), adding offline Bengali (`বাংলা`), Hindi (`हिन्दी`), Polish (`pl`), Portuguese (`pt`) and multilingual auto-detect. Not bundled in default installers; download on demand or import offline (offline import expects `silero_vad.onnx` in the same folder as the `.tar.bz2` archive, or pass `--pack multilingual --offline-only --archive <tar.bz2> --vad <silero_vad.onnx> --target <dir>` to `tools/voice-install.mjs`).
- **Optional high-accuracy Qwen3-ASR 0.6B pack (v0.6.5, `838 MB`, Apache-2.0):** `sherpa-onnx-qwen3-asr-0.6B-int8-2026-03-25` (pinned SHA-256 `393f8a14e2f5fb96746aaab342997a40641001fbd5bf9592a080a8329178ee96`) paired with `silero_vad.onnx`, supporting `auto`, `zh`, `en`, `hi` and `pl` with Silero VAD pre-roll ring and deterministic pinyin hotwords. Download on demand or import offline (`--pack qwen3`). Set `SKYDIVE_QWEN3_VOICE_URL` to override the archive URL.
- **Optional official Codex CLI component (separate download):** Choosing **Use ChatGPT account → Prepare official sign-in component** downloads the pinned official `openai/codex` release (`rust-v0.179.0`, ~`114–196 MiB`) into app-private user data with SHA-256 verification without modifying system `PATH` or `~/.codex`. **Import offline archive** and `SKYDIVE_CODEX_DOWNLOAD_URL` are supported; automatic background downloads are never performed.

Downloads use GitHub directly by default and verify the pinned SHA-256 before extraction. Linux requires `tar` and `bzip2`; Windows prefers the system `tar.exe`. If GitHub is slow, set one of these environment variables before launching the app (source checkouts also read `.env`):

- `SKYDIVE_GITHUB_MIRRORS=auto` — probes GitHub and the [built-in third-party mirrors](https://github.com/Valen-Team/open-skydive/blob/main/tools/voice-download.mjs) in parallel (mirrors receive your IP address and the public model URL). GitHub is preferred at 1 MiB/s or faster; otherwise the fastest mirror is tried first, with automatic fallback on failure or checksum mismatch.
- `SKYDIVE_GITHUB_MIRRORS=https://mirror-one.example/,https://mirror-two.example/` — comma-separated list of your own trusted HTTPS prefixes.
- `SKYDIVE_VOICE_URL=https://...` — single HTTPS archive URL for the `134 MB` Mandarin/English pack, bypassing mirror selection (`SKYDIVE_MULTILINGUAL_VOICE_URL` for the `198 MB` multilingual pack, `SKYDIVE_QWEN3_VOICE_URL` for the `838 MB` Qwen3-ASR 0.6B pack).

You can also run the bundled launcher under the same account and restart the app afterward:

| System | Command or shortcut |
| --- | --- |
| macOS | `"/Applications/Open Skydive.app/Contents/Resources/install-voice.command"` |
| Windows | **Start → Open Skydive → Install offline speech** or `"%LOCALAPPDATA%\Programs\Open Skydive\install-voice.cmd"` |
| Debian package | `/opt/open-skydive/install-voice` |
| Portable Linux | `./install-voice` inside the extracted directory |

To install completely offline, pass the path to the original `.tar.bz2` archive matching [`desktop/speech.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech.mjs) as the first argument. The default directory is `~/.cache/open-skydive`; override with `SKYDIVE_ASR_DIR` before launch.

## Build from source {#build-from-source}

Use a clean checkout, Node.js 22.12+, npm with optional dependencies enabled and the matching [official Electron 45.7.0 ZIP](https://github.com/electron/electron/releases/tag/v45.7.0) left compressed in the project root (run `npm ci` and `npm test` first).

The [installer builder](https://github.com/Valen-Team/open-skydive/blob/main/tools/build-installers.mjs) checks host tools, application files, native dependency versions and the pinned Electron ZIP SHA-256 digest. Append `--check` after the ZIP to validate inputs without building. Starting in **v0.6.3**, pass `--with-voice <archive-or-dir>` to `tools/build-installers.mjs` or `tools/package-desktop.mjs` to bundle the verified `134 MB` Mandarin/English speech pack into the staged installer or portable/AppImage package. Outputs and `.sha256` files are written to `out/`.

### Apple silicon Mac

Requires `ditto`, `plutil`, `codesign` and `pkgbuild` (set `SKYDIVE_SKIP_DMG=1` to skip DMG creation):

```sh
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip --check
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip
```

Local builds use an ad hoc app signature by default. For distribution, follow the [Developer ID and notarization instructions](https://github.com/Valen-Team/open-skydive/blob/v0.6.7/docs/packaging.md#developer-id-signing-and-notarization). With the required certificates and Keychain profile, run `npm run package:mac:signed` followed by `npm run notarize:mac`.

### Windows x64 from Linux

Requires `unzip` and NSIS (`makensis`):

```sh
win_build=$(mktemp -d)
cp package.json package-lock.json "$win_build/"
npm ci --prefix "$win_build" --ignore-scripts --include=optional --os=win32 --cpu=x64
SKYDIVE_NATIVE_MODULES="$win_build/node_modules" npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip --check
SKYDIVE_NATIVE_MODULES="$win_build/node_modules" npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip
```

### Linux x64

Requires `unzip` and `dpkg-deb` for `.deb`, or GNU tar and gzip for the portable archive:

```sh
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip --check
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip
npx install-electron
npm run package:linux
(cd out && sha256sum -c open-skydive-linux-x64.tar.gz.sha256)
```

For an optional source-only Linux x64 **AppImage** build, install `appimagetool` on `PATH` (or set `APPIMAGETOOL`) and run `npm run package:linux -- --appimage` after installing dependencies (AppImage startup and GNOME/KDE Wayland sessions on a clean Linux host still need real-machine verification).

All four builds stage files from [`tools/stage-app.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/stage-app.mjs), excluding `.env` files, development adapters, test profiles, recordings, tests and unbundled speech models. Third-party licenses include [Apache 2.0](https://github.com/Valen-Team/open-skydive/blob/main/tools/licenses/Apache-2.0.txt), the [ONNX Runtime notice](https://github.com/Valen-Team/open-skydive/blob/main/docs/licenses/onnxruntime.txt) and the [X-ASR speech notice](https://github.com/Valen-Team/open-skydive/blob/main/docs/licenses/x-asr-notice.txt).
