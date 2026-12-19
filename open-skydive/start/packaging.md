---
title: "Packages & permissions"
description: "Install Open Skydive v0.6.2 on macOS, Windows and Linux (X11 & Wayland portal), use one-line terminal scripts, Homebrew or in-app updates, verify SHA-256 checksums, configure speech mirrors and build installers from source."
---

# Packages & permissions (v0.6.2)

Download the installer and matching `.sha256` file from the [v0.6.2 release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.2). Desktop packages bundle Electron, the native input driver and the speech recognition runtime. Launch the app and click **Try the demo** or **Open practice canvas** for offline exercises without an API key, microphone, speech model or separate Node.js installation.

| System | Download | Install and launch |
| --- | --- | --- |
| Apple silicon Mac | [`Open-Skydive-0.6.2-mac-arm64.dmg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/Open-Skydive-0.6.2-mac-arm64.dmg) or [`Open-Skydive-0.6.2-mac-arm64.pkg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/Open-Skydive-0.6.2-mac-arm64.pkg) | Use the DMG and follow [macOS first launch](#macos-first-launch). The unsigned PKG is an alternative for managed or test installs. |
| Windows x64 | [`Open-Skydive-0.6.2-windows-x64.exe`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/Open-Skydive-0.6.2-windows-x64.exe) | Run under your user account. Installs to `%LOCALAPPDATA%\Programs\Open Skydive` and launches from **Start → Open Skydive**. Uninstall through **Installed apps** or Start. Windows SmartScreen may flag the unsigned installer. |
| Debian or Ubuntu x64 | [`open-skydive_0.6.2_amd64.deb`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/open-skydive_0.6.2_amd64.deb) | Open with your package manager or run `sudo apt install ./open-skydive_0.6.2_amd64.deb`. Launch from the applications menu or run `open-skydive`. |
| Linux x64, portable | [`open-skydive-linux-x64.tar.gz`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/open-skydive-linux-x64.tar.gz) | [Extract and launch](#portable-linux) as your regular desktop user with the checksum from the same release. |

## Verify SHA-256 checksums

Fetch the matching `.sha256` file (or [`SHA256SUMS.txt`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.2/SHA256SUMS.txt)) from the same release and stop if the digest differs:

- **macOS:** `shasum -a 256 -c Open-Skydive-0.6.2-mac-arm64.dmg.sha256` (or `.pkg.sha256`)
- **Windows PowerShell:** compare `(Get-FileHash .\Open-Skydive-0.6.2-windows-x64.exe -Algorithm SHA256).Hash` with the first field of `Get-Content .\Open-Skydive-0.6.2-windows-x64.exe.sha256`
- **Linux:** `sha256sum -c open-skydive_0.6.2_amd64.deb.sha256`

## One-line install, Homebrew & updates {#one-line-install}

You can also install from the terminal. Both scripts verify the release manifest and SHA-256 digest before installing:

- **macOS or Linux:** `curl -fsSL https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.sh | sh` (pass `-s -- --deb` on Debian or Ubuntu to install the `.deb` package instead of `~/.local/opt/open-skydive`). On Apple silicon Macs, the script clears the quarantine attribute after the SHA-256 check succeeds.
- **macOS Homebrew:** `brew tap valen-team/skydive https://github.com/Valen-Team/open-skydive && brew install --cask valen-team/skydive/open-skydive`
- **Windows PowerShell:** `irm https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.ps1 | iex`
- **In-app updates:** Choose **Settings → Check for updates**, or turn on **Check for updates automatically** to check GitHub Releases once a day in the background. Writable macOS, Windows and portable Linux installs verify the new package's SHA-256 and apply it when you click **Restart to update**; system `/opt/open-skydive` `.deb` installs and apps launched directly from a disk image link to the release download instead.

## Code signing policy {#code-signing-policy}

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Windows release installers are built directly from the public repository via [GitHub Actions](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) without local developer builds.

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** See [Privacy policy](/open-skydive/start/models-and-privacy/#privacy-policy). This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

## macOS first launch {#macos-first-launch}

The Mac app carries an ad hoc signature and is not notarized by Apple.

1. Open the DMG and drag **Open Skydive** into **Applications**.
2. Try opening it from **Applications**.
3. If Gatekeeper blocks it after you have verified the SHA-256 checksum against the GitHub release, open **System Settings → Privacy & Security → Open Anyway** and confirm for Open Skydive ([Apple instructions](https://support.apple.com/en-us/102445)).

On managed Macs where **Open Anyway** is unavailable, use the [browser practice canvas](pathname:///open-skydive/demo/) or ask your administrator.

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
- **macOS input:** grant **Accessibility** for input, **Screen Recording** for capture and **Microphone** only when using speech (use **System & permission check** inside the app to inspect permissions; capture is blocked automatically while the screen is locked).
- **Windows input:** v0.5.0–v0.6.2 harden high-DPI and multi-display capture (stopping safely if a tracked window moves across displays or the target display cannot be identified), virtual-desktop `SendInput` pointer moves/drags with cursor borrow/return, UIPI takeover preservation, focus restoration and subprocess handling. Target non-elevated windows and start in **Guide only** on a test document when testing live control.
- **Local OCR:** requires Tesseract on PATH with English data; for English + Simplified Chinese, install both packs and set `SKYDIVE_OCR_LANG=eng+chi_sim` before launch.
- **Remote & local models:** choose **Connect your desktop** for **OpenAI** (default), **DeepSeek**, **Gemini**, **Local models** (Ollama / LM Studio discovery), **Codex** or **Custom endpoint** (Responses or Chat Completions) and test the connection before sharing your screen; use **More settings → Model connection** for all providers (including **Google Gemini** and **Codex (local CLI)**). Remove any saved connection inside the app before uninstalling if you want to clear it (the Windows uninstaller leaves user data and speech files in place).

## Optional speech pack {#optional-speech-pack}

Leave desktop control, then choose **Settings → Download speech pack** (or **Download · 134 MB** on the launch screen). The installer downloads the English + Mandarin Sherpa ONNX model directly from GitHub by default and verifies its pinned SHA-256 before extraction. Linux requires `tar` and `bzip2`; Windows prefers the system `tar.exe`.

If GitHub is slow, set one of these environment variables before launching the app (source checkouts also read `.env`):

- `SKYDIVE_GITHUB_MIRRORS=auto` — probes GitHub and the [built-in third-party mirrors](https://github.com/Valen-Team/open-skydive/blob/main/tools/voice-download.mjs) in parallel (mirrors receive your IP address and the public model URL). GitHub is preferred at 1 MiB/s or faster; otherwise the fastest mirror is tried first, with automatic fallback on failure or checksum mismatch.
- `SKYDIVE_GITHUB_MIRRORS=https://mirror-one.example/,https://mirror-two.example/` — comma-separated list of your own trusted HTTPS prefixes.
- `SKYDIVE_VOICE_URL=https://...` — single HTTPS archive URL, bypassing mirror selection.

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

The [installer builder](https://github.com/Valen-Team/open-skydive/blob/main/tools/build-installers.mjs) checks host tools, application files, native dependency versions and the pinned Electron ZIP SHA-256 digest. Append `--check` after the ZIP to validate inputs without building. Outputs and `.sha256` files are written to `out/`.

### Apple silicon Mac

Requires `ditto`, `plutil`, `codesign` and `pkgbuild` (set `SKYDIVE_SKIP_DMG=1` to skip DMG creation):

```sh
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip --check
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip
```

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

All four builds stage files from [`tools/stage-app.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/stage-app.mjs), excluding `.env` files, development adapters, test profiles, recordings, tests and speech models. Third-party licenses include [Apache 2.0](https://github.com/Valen-Team/open-skydive/blob/main/tools/licenses/Apache-2.0.txt) and the [ONNX Runtime notice](https://github.com/Valen-Team/open-skydive/blob/main/docs/licenses/onnxruntime.txt).
