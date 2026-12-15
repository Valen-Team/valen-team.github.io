---
title: "Packages & permissions"
description: "Install v0.3.0 desktop packages on macOS, Windows and Linux, verify SHA-256 checksums, grant OS permissions and build installers from source."
---

# Packages & permissions (v0.3.0)

Choose a file under **Assets** on the [v0.3.0 release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0). Desktop packages bundle Electron, the native input driver and the speech recognition runtime. The practice canvas works offline with typed instructions without an account, microphone, speech model or separate Node.js installation.

| System | Download | Install and launch |
| --- | --- | --- |
| Apple silicon Mac | `Open-Skydive-0.3.0-mac-arm64.dmg` or `Open-Skydive-0.3.0-mac-arm64.pkg` | Drag **Open Skydive** into **Applications**, or run the package installer. |
| Windows x64 | `Open-Skydive-0.3.0-windows-x64.exe` | Run under your user account. Installs to `%LOCALAPPDATA%\Programs\Open Skydive`. Launch from **Start → Open Skydive**. |
| Debian or Ubuntu x64 | `open-skydive_0.3.0_amd64.deb` | Install with your package manager. Launch from the applications menu or run `open-skydive`. |
| Linux x64, portable | `open-skydive-linux-x64.tar.gz` | Extract and launch as your regular desktop user. |

## Verify SHA-256 checksums

Before opening a download, fetch the matching `.sha256` file from the same release and stop if the digest differs:

- **macOS**: `shasum -a 256 -c Open-Skydive-0.3.0-mac-arm64.pkg.sha256` (or `.dmg.sha256`)
- **Windows PowerShell**: compare `Get-FileHash .\Open-Skydive-0.3.0-windows-x64.exe -Algorithm SHA256` with `Get-Content .\Open-Skydive-0.3.0-windows-x64.exe.sha256`
- **Linux**: `sha256sum -c open-skydive_0.3.0_amd64.deb.sha256`

The Mac app carries an ad hoc signature without Developer ID notarization; Windows and Linux installers are unsigned. Keep OS security protections enabled if a download is blocked.

## Portable Linux

Requires a glibc x64 desktop with Electron system libraries and working Chromium sandbox support:

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

Keep the extracted files together. The portable archive does not install system libraries or alter permissions.

## OS permissions and desktop features

- **Linux input**: requires X11, `libX11` and `libXtst`. Use the practice canvas on Wayland. Linux input has been exercised on an isolated X11 display.
- **macOS input**: grant **Accessibility** for input, **Screen Recording** for capture and **Microphone** only when using speech.
- **Windows input**: covered by automated tests with simulated events; live Windows installation and control remain unverified. Treat Mac and Windows desktop control as experimental and start in **Guide only** on a test document.
- **Local OCR**: requires Tesseract on PATH with English data. For English and Simplified Chinese, install both packs and set `SKYDIVE_OCR_LANG=eng+chi_sim` before launch.
- **Remote models**: configure via **Settings → Model connection** or launch-time environment variables (see [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example)). Remove any saved connection inside the app before uninstalling if you want to clear it.

## Optional speech pack

Leave desktop control, then choose **Settings → Download speech pack**. The installer fetches the English and Mandarin model (about 134 MB) using `curl` and `tar` with bzip2 support and verifies its pinned SHA-256 before extraction.

You can also run the bundled voice installer directly and restart the app afterward:

| System | Command or shortcut |
| --- | --- |
| macOS | `"/Applications/Open Skydive.app/Contents/Resources/install-voice.command"` |
| Windows | **Start → Open Skydive → Install offline speech** or `"%LOCALAPPDATA%\Programs\Open Skydive\install-voice.cmd"` |
| Debian package | `/opt/open-skydive/install-voice` |
| Portable Linux | `./install-voice` inside the extracted directory |

To install offline, pass the path to the original `.tar.bz2` archive matching [`desktop/speech.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech.mjs) as the first argument. The default model directory is `~/.cache/open-skydive`; override with `SKYDIVE_ASR_DIR` before launch.

## Build installers from source

Use a clean checkout, Node.js 22.12+, npm with optional dependencies enabled and the matching [official Electron 45.7.0 ZIP](https://github.com/electron/electron/releases/tag/v45.7.0) left compressed in the project root.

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

All four builds stage files from [`tools/stage-app.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/stage-app.mjs), excluding `.env` files, profiles, recordings, tests and speech models.
