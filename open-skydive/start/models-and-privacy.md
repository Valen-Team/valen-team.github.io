---
title: "Models, privacy & build"
description: "Connect Gemini Live, DeepSeek or OpenAI-compatible providers, inspect what data each mode sends, and run or build Open Skydive from source."
---

# Models, privacy & build

## Connect a model

1. Choose **Connect model** in the desktop app. **Gemini Live** and **DeepSeek Vision** each need only their own API key. You can also connect OpenAI or a compatible service with a model ID and base URL.
2. By default, a connection lasts until you quit. To persist across launches when your OS supports encryption, select **Remember with system encryption** and choose **Use connection**. On macOS, select **Unlock saved connection** on later launches. Saving or unlocking may prompt for access to the app's Keychain item; leave the box unchecked to work without Keychain. Applying a session-only connection removes any previously saved connection.
3. Select the active provider under **Mode** and read the destination and data notice before enabling it. A failed text request never falls back to a screenshot model automatically.

## What data each mode sends

| Mode | Data sent to the provider |
| --- | --- |
| Local commands | None. Optional OCR and local speech run on your computer. |
| Valen-Decision (`valen-2b`, free default) | Sends screenshots and the current instruction to `https://api.valen-team.workers.dev` (or your `VALEN_API_URL`) for single-pass `bbox` grounding, gesture selection and risk scoring. No API key required on the default endpoint; high-risk clicks always require approval. |
| Gemini Live (experimental) | Sends task context and images to Google. With the mic enabled, local speech detection shares speech and brief surrounding audio. Desktop clicks require approval; optional OCR verifies the label locally. |
| DeepSeek Vision (`deepseek-flash`) | Sends screenshots, instructions and recent actions to DeepSeek. Speech is transcribed locally. |
| DeepSeek Flash (`deepseek-v4.1-flash`) | Sends instructions, recent history and text with positions from local OCR (or canvas controls and text). Desktop use requires Tesseract. |
| Other model IDs via Responses | Sends instructions, recent history and a screenshot per decision. |
| OpenAI Realtime | Sends instructions and streams audio whenever the microphone is on, including silence. Screen images are sampled only during detected speech or an active task, and sampling pauses while awaiting approval. Connects directly to OpenAI; live endpoint testing is pending. |

OCR text can contain sensitive information. Use a trusted provider and test data. Providers may retain or bill requests. On Linux X11, typing temporarily uses the clipboard and restores plain text when possible.

Expand the task summary to view elapsed time, action counts and provider-reported token usage where available. The [in-memory activity report](https://github.com/Valen-Team/open-skydive/blob/main/src/activity.mjs) is kept separate from recent conversation history. **Forget history** clears recent conversation history; **Clear connection** removes the saved connection and restores the launch configuration (which may include environment variables).

## Use from coding agents (MCP)

Open Skydive ships a zero-dependency stdio MCP server (`desktop/mcp.mjs`) so **Claude Code**, **Codex** and **Cursor** can observe the screen, locate UI elements via keyless Valen-Decision `bbox`, ask typed screen questions, draw live annotations, and trigger approved desktop actions:

```sh
claude mcp add open-skydive -- node /path/to/open-skydive/desktop/mcp.mjs
```

See [`docs/mcp.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/mcp.md) for the 6-tool reference and loopback bridge (`SKYDIVE_MCP_PORT` / `SKYDIVE_MCP_TOKEN`) setup.

## Run from source

Requires a graphical desktop, Node.js 22.12+ and npm (keep optional platform dependencies enabled):

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci
npx install-electron
npm start
```

Useful commands:

- `npm run demo` — launch the browser practice canvas
- `npm run build:demo` — build the standalone single-file HTML canvas
- `npm run voice:install` — download and verify the local speech model
- Launch-time configuration variables are documented in [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example). Keep credentials out of version control and distributable packages.

For unit, UI, desktop and isolated X11 tests, see [Testing & demos](/open-skydive/reference/testing/).

## Build an installer

The [installer builder](https://github.com/Valen-Team/open-skydive/blob/main/tools/build-installers.mjs) takes a target and an official Electron ZIP matching [`package.json`](https://github.com/Valen-Team/open-skydive/blob/main/package.json), checks the pinned SHA-256 digest and writes installers and `.sha256` files to `out/`.

| Build host | Command |
| --- | --- |
| macOS (`codesign`, `pkgbuild`, `hdiutil`) | `npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip` |
| Linux (`unzip`, NSIS `makensis`) | `npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip` |
| Linux x64 (`unzip`, `dpkg-deb`) | `npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip` |
| Linux x64 portable archive | `npm run package:linux` |

For cross-builds, set `SKYDIVE_NATIVE_MODULES` to a directory containing the target platform's Koffi and Sherpa ONNX packages matching the lockfile. Append `--check` after the ZIP to validate inputs without building. Full instructions are in [Packages & permissions](/open-skydive/start/packaging/).

The [session controller](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs) rejects stale approvals and limits model tasks to 12 planning rounds and 36 actions. The [action protocol](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs) validates every model output before dispatch.
