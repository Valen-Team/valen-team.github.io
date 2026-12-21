---
title: "Models, Single/Dual & privacy"
description: "Configure OpenAI, DeepSeek, Gemini 4 / gemini-helium, Claude, OpenRouter, NVIDIA NIM, Codex CLI login bootstrap, local Ollama/LM Studio discovery or opt-in Gemini Live & OpenAI Realtime, choose Single/Dual and approval tiers, inspect data flow and run from source."
---

# Models, Single/Dual & privacy

## Configure a vision model {#model-setup}

Choose **Connect your desktop** on the **Welcome** screen (from the practice canvas, click **Home** first). Switching providers clears any unsaved key you just entered. In **v0.6.3**, setup is organized into four explicit connection paths — **Use ChatGPT account**, **Use API Key**, **Connect local service** and **Custom endpoint** — and cancelling or leaving **Remember** unchecked preserves your existing saved connection. Key prefixes are checked locally — for shared prefixes such as `sk-`, confirm the destination before testing. Open **More settings → Model connection** to see all providers:

- **OpenAI (default):** Selected by default with `gpt-6.1-terra` and `low` reasoning effort (`SKYDIVE_EFFORT=low`). Click **Create an OpenAI API key**, paste a key from [OpenAI API keys](https://platform.openai.com/api-keys) for a project with access to the selected model, and click **Test connection**. Open **More settings → Model connection** to choose `gpt-6-luna`, `gpt-6.2-sol`, or **Enter model ID** (requires image input and JSON output on the Responses API).
- **DeepSeek:** Selects DeepSeek V4.1 Flash (`deepseek-flash`) automatically. Paste your key from [DeepSeek API keys](https://platform.deepseek.com/api_keys) and click **Test connection**.
- **Gemini Vision:** Paste a Google AI Studio key and click **Test connection** (or configure `GEMINI_API_KEY` and optional `GEMINI_MODEL`). v0.6.3 presets cover `gemini-helium` (default), `gemini-4-hydrogen`, `gemini-4-neon` and `gemini-4-carbon` with `LOW`/`MINIMAL` thinking levels.
- **Anthropic Claude, OpenRouter & NVIDIA NIM:** Dedicated provider options in **Model connection** (`ANTHROPIC_API_KEY` with default `claude-sonnet-4-5`, `OPENROUTER_API_KEY`, and the **NVIDIA NIM** vision preset).
- **Local models (Ollama / LM Studio):**
  - **One-click discovery:** Click **Connect local service** on Welcome (or **Scan local models** in **More settings → Model connection**) to run a read-only probe of `127.0.0.1:11434` (Ollama) and `127.0.0.1:1234` (LM Studio), bypassing proxies and redirects without downloading models or starting/stopping local services. Click **Rescan** to refresh, then **Verify & use** to test image input with the built-in blue-square image.
  - **Manual setup:** Start Ollama or LM Studio locally, enter the installed vision model ID, use the prefilled loopback URL, and leave the key blank if unauthenticated. For strictly on-device processing, use a local model in **Single** mode and keep cloud features off (remote **Dual** verification sends unmarked screenshots to the displayed verifier).
- **ChatGPT / Codex account:** Choose **Use ChatGPT account** to run user-triggered **Prepare official sign-in component** (downloads the pinned official `openai/codex` CLI release and verifies its SHA-256 into app-private data with an isolated `HOME`, never modifying system `PATH` or `~/.codex`) or **Import offline archive**, then **Sign in with ChatGPT** (**Reuse existing sign-in** is offered when already signed in). Testing sends a built-in blue-square image and prompt to OpenAI; planning sends screenshots and task context through `codex app-server` using your account quota (`SKYDIVE_CODEX_EFFORT=low` by default). Its read-only session disables external tools, MCP, web search and local history (streaming previews and AX are unavailable; verified on macOS with `codex-cli 0.172.0`; Windows and Linux still need verification).
- **Custom endpoint:** Enter its **Base URL** (e.g. `https://api.example.com/v1`), exact **Model ID**, **API key**, and **API protocol**: **Responses** (`/v1/responses`) or **Chat Completions** (`/v1/chat/completions`). With **Responses**, `deepseek-v4.1-flash` (or a four-digit variant such as `deepseek-v4.1-flash-1214`) keeps the local OCR text path; choose **Chat Completions** to use image input with a vision-capable deployment. For keyless local servers, choose Ollama or LM Studio.

With a vision model configured, later launches open straight at the **floating bar**. Unlock your saved connection if prompted, review the recipient and optionally type a command before granting access. Opening the bar and unlocking the key leave screen capture and the microphone off (optional tray settings control whether revealing the panel starts listening). Click **Home** to revisit **Welcome**.

**HTTP and private-network endpoints:** Public remote endpoints require HTTPS. Unencrypted HTTP is allowed only on `localhost` / `127.0.0.1` and private-network IP literals (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`).

### Test, share scope and key storage

1. Click **Test connection**. Vision probes send a built-in test image and fixed prompt to verify image input and JSON output without capturing your desktop (API fees may apply on cloud endpoints).
2. Choose **Target display** if you have multiple monitors (**Display** on Welcome). To share the entire selected display, review the recipient and permissions and click **Allow screenshots and desktop control**. To limit sharing to a region, open **More settings**, apply the connection, choose **Select area**, drag around the target window and click **Allow screenshots & control**.
3. Keys entered in the app stay in memory until you quit by default; when OS encryption is available, you can select **Remember with system encryption**. In a source checkout, copy [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example) to `.env` for model settings (a saved in-app connection takes precedence once loaded; process-only flags such as `SKYDIVE_AX_TREE=0`, `SKYDIVE_CODEX_PATH`, `SKYDIVE_SPEECH_WARMUP=0`, `SKYDIVE_MCP_*` and `SKYDIVE_WAYLAND_PORTAL=0` must be set in the launch environment).

![Welcome with the demo, speech setup and desktop connection options](/img/open-skydive/launch-en.png)

## Choose Single or Dual & approval tier {#approval}

Expand **Execution options** on the connection screen (where you can also enable **Guide only**) or use **Execution mode** in settings:

- **Single:** One vision model plans each next step directly. Start here for the simplest setup and lowest request count.
- **Dual:** In addition to the vision planner, Dual sends unmarked workspace screenshots and speech transcripts to an independent decision model — **Valen 4B** (`valen-4b`) by default — to check voice intent, independently locate click targets, assess risk and verify visible results. A disagreement blocks the click, and changing your planner preserves separate decision provider settings.

With a desktop vision model and **Guide only** turned off, choose an **Approval** tier (fresh profiles start on **Smart**; local commands and MCP actions keep their own approval rules):

| Approval tier | Behavior |
| --- | --- |
| **Ask every time** (`always`) | Prompts for explicit confirmation on every real click, drag, text entry and key press; disables automatic countdown and grouped approvals. |
| **Smart (Recommended)** (`smart`) | Runs verified low-risk steps automatically. In **Dual**, an automatic click also requires independent location agreement on an unmarked screenshot and a low-risk verdict; text entry requires its own verdict, and a failed Dual check never falls back to Single auto-click. |
| **Turbo (this session only)** (`turbo`) | **Single** mode only. On typed requests, Turbo can click Send, press Enter or Shift+Enter and send ordinary single-line messages without asking, while speeding up editing, navigation and non-sensitive drags. Changing scope, leaving desktop control or restarting clears Turbo. |

**Hard safety floor across all three tiers:** **Smart** and **Ask every time** always confirm before sending messages, and **all three tiers** (including **Turbo**) require explicit confirmation before sending messages by voice, sending via a saved workflow, sending bulk messages or drafts containing secrets, deleting, paying, publishing, granting access, entering terminal commands, interacting with sensitive fields or protected regions, using dangerous shortcuts or entering multiline text.

Set `SKYDIVE_DUAL_DECIDER` in the launch environment (or `.env` in a source checkout) and restart to change the Dual verifier:

| `SKYDIVE_DUAL_DECIDER` | Destination and model |
| --- | --- |
| `valen` (default) | Hosted Valen (`https://api.valen-team.workers.dev`) or `VALEN_API_URL`, using `VALEN_MODEL` (default `valen-4b` in Dual) and optional `VALEN_API_KEY`. |
| `decisions` | Any independent `/v1/decisions` server supporting `choice` and `bbox` (`DECISION_BASE_URL`, `DECISION_MODEL`, optional `DECISION_API_KEY`). |
| `jev` | Direct TypeSafe `/v1/systemone` with your own `TYPESAFE_API_KEY` (or `JEV_API_KEY`) and `JEV_MODEL` (default `jev-latest`). |
| `planner` | Re-reads the unmarked target with the same planner model; no separate decision service. |

During a task, say **“Revise: keep the title but use the evening slot.”** (or in Chinese, **“改口，标题照旧，改选晚场”**). A recognized revision invalidates pending approvals and replans from the current screen.

## Optional Gemini Live & OpenAI Realtime voice {#gemini-live}

Cloud real-time voice engines are **off by default** and separate from local Sherpa-ONNX offline speech recognition:

1. **Gemini Live:** Configure `GEMINI_API_KEY` (optional `GEMINI_LIVE_MODEL`, default `gemini-live-1`). Open **Live Voice**, review the data-sharing disclosure and choose **Start Live Voice**. This streams microphone audio continuously to Google (API fees may apply). Voice alone never sends screen frames or acts on the desktop.
2. **OpenAI Realtime (v0.6.3):** Configure an official `OPENAI_API_KEY` (proxy `AUTH_TOKEN`, custom `OPENAI_BASE_URL` and ChatGPT sign-in are excluded; optional `OPENAI_REALTIME_MODEL=gpt-realtime` and `OPENAI_REALTIME_VOICE=alloy`). After reviewing the disclosure, audio connects directly via native WebSocket to `wss://api.openai.com/v1/realtime` and is mutually exclusive with local mic, PTT and offline TTS via `AudioCoordinator`.
3. **Opt-in screen sharing:** To let either engine see the screen, enable desktop vision or **Guide only**, verify your selected display or region, and separately approve **Share selected screen (allow verified actions)**. **Guide only** blocks input; actions in control mode still follow active session checks, your approval tier and Dual verification.
4. Choose **Stop Live Voice** (or hide to the system tray) to end the connection immediately.

## Privacy policy {#privacy-policy}

Open Skydive does not include analytics, crash reporting or background telemetry. This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it:

- **Offline practice, local commands & local speech/TTS:** Bundled Sherpa-ONNX Mandarin/English speech recognition (including background warmup and the 12-second phrase test), optional local Whisper Base + Silero VAD multilingual decoding, local control numbering (`Allow local control reading (Accessibility)`), local Tesseract OCR and optional OS offline voice playback run locally on your machine with zero network requests.
- **Optional downloads & update checks:** Downloading the optional `198 MB` multilingual Whisper pack (or refreshing the `134 MB` pack from source), triggering **Prepare official sign-in component** for Codex CLI, or running **Settings → Check for updates** (or enabling **Check for updates automatically**) fetches public release archives/manifests and verifies pinned SHA-256 digests from [GitHub Releases](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) (or user-configured `SKYDIVE_GITHUB_MIRRORS` / `SKYDIVE_VOICE_URL` / `SKYDIVE_MULTILINGUAL_VOICE_URL` / `SKYDIVE_CODEX_DOWNLOAD_URL`).
- **User-selected model, voice & search endpoints:** When you connect and enable a model, Live Voice engine or experimental background search, Open Skydive sends only the inputs required for the active mode (detailed below) to the endpoint you selected — such as [OpenAI](https://openai.com/policies/privacy-policy/) (API, Realtime or Codex CLI), [DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), [Google Gemini](https://ai.google.dev/gemini-api/terms), [Anthropic](https://www.anthropic.com/legal/privacy), [OpenRouter](https://openrouter.ai/privacy), NVIDIA NIM, the hosted Valen-Decision service in Dual/MCP mode, or your own local/custom endpoint. API keys stay in memory by default unless you opt into OS-encrypted storage.

### What data each mode sends

| Connection / mode | Data sent to the provider |
| --- | --- |
| Offline canvas, Local commands, Keyless trial & Control numbers | None. Screenshots, local AX control reads, microphone audio, optional Tesseract OCR, bundled Sherpa-ONNX speech, optional Whisper Base pack and offline TTS stay on your device. |
| Valen-Decision (Dual default & MCP) | Sends unmarked workspace screenshots and transcripts/instructions to `https://api.valen-team.workers.dev` (or your `VALEN_API_URL`) for intent routing, `bbox` localization, risk scoring and outcome checks. No API key required on the default endpoint. |
| OpenAI / Gemini Vision / Anthropic / OpenRouter / NVIDIA NIM / Custom vision | Sends screenshots of the shared display or region, commands, transcript fragments and recent actions to the selected provider (`generativelanguage.googleapis.com` for Gemini Vision). Speech stays local. |
| DeepSeek Vision (`deepseek-flash`) | Same as above to DeepSeek; if optional early prelocation is enabled, opening the mic sends one screenshot before speech. Speech stays local. |
| ChatGPT / Codex account (`codex app-server`) | Sends shared screenshots and task context through the local official Codex CLI (isolated `HOME`) to the Codex service using your account quota, inside a read-only session with external tools, MCP, web search and local history disabled. |
| Gemini Live & OpenAI Realtime (opt-in, off by default) | Streams live microphone audio to Google (`Gemini Live`) or `wss://api.openai.com/v1/realtime` (`OpenAI Realtime`) while active; sends frames of the selected display or region **only** after separate screen-sharing consent. |
| Experimental background browser search (opt-in, off by default) | Isolated, signed-out temporary browser visits only the user-approved domain and query for read-only lookups; never reuses personal cookies/logins, never steals focus or clipboard, blocks CAPTCHAs/login walls/unapproved redirects/downloads/POSTs and never falls back to foreground. |
| Local Ollama / LM Studio | Discovery scans loopback `127.0.0.1:11434` and `127.0.0.1:1234` only (no proxies, redirects, downloads or service restarts). In **Single** mode with cloud features off, screenshots and instructions stay on your local server. |
| Accessibility control metadata (local reading vs Single vision sharing) | **Allow local control reading (Accessibility)** stays strictly on device for offline 1–48 control numbers and local workflows. **Share visible control metadata (Accessibility)** is a separate per-session opt-in (off by default, cleared on restart or scope/model/connection changes; `SKYDIVE_AX_TREE=0` disables AX) that attaches filtered visible control names, parent context, roles, states and normalized geometry in **Single** mode across macOS AX, Windows UIA and Linux AT-SPI (physical Windows/Linux host verification pending). Input values are filtered from AX metadata, though visible text in screenshots is still sent — crop sensitive windows out before sharing. |
| DeepSeek Flash text (`deepseek-v4.1-flash`) | Sends instructions, recent history and local Tesseract OCR text boxes (or canvas controls); optional goal checks use `SKYDIVE_GOAL_DECIDER` (default off; Valen or Jev when enabled). |

A failed text request never falls back to a screenshot model automatically. Hiding to the system tray stops listening, screen capture, playback, Live Voice and desktop bridge access immediately. Expand the task summary to inspect elapsed time, action counts and reported token usage. **Forget history** clears recent conversation history; **Clear connection** removes the saved connection and restores launch configuration.

## Use from coding agents (MCP)

Open Skydive ships a zero-dependency stdio MCP server (`desktop/mcp.mjs`) with `--status`, `--print-config`, and opt-in local bridge auto-discovery (`bridge.json`) for **Claude Code**, **Codex**, **Cursor** and **OpenCode**. See the full [MCP setup & permissions reference](/open-skydive/start/mcp/).

## Run from source {#run-from-source}

Requires a graphical desktop, **Node.js 22.12+** and npm (keep optional platform dependencies enabled):

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci
npx install-electron
npm start
```

Useful commands:

- `node tools/doctor.mjs --json` (or `npm run doctor`) — check local Node, Electron, speech pack, offline TTS, Tesseract OCR, display backend and configured providers without capturing the screen or printing secrets (on macOS, inspect live OS permissions in **System & permission check** inside the app)
- `node desktop/mcp.mjs --status` / `node desktop/mcp.mjs --print-config claude` — inspect MCP readiness and print client setup snippets (`npm run mcp` starts the stdio server)
- `npm run demo` — launch the browser practice canvas locally
- `npm run build:demo` — build `out/open-skydive.html` (add `-- --docs` to refresh `docs/field-guide.html` and `docs/field-guide-zh.html`)
- `npm run voice:install` — download and verify the local English + Mandarin speech pack
- Launch-time configuration variables are documented in [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example). Keep credentials out of version control and distributable packages.

For unit, UI, desktop, dual-brain, single-brain and isolated X11 tests, see [Testing & demos](/open-skydive/reference/testing/). For Linux X11 vs Wayland setup and building macOS, Windows, Linux and optional AppImage packages from source, see [Packages & permissions](/open-skydive/start/packaging/#build-from-source).

The [session controller](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs) rejects stale approvals and limits model tasks to 12 planning rounds and 36 actions. The [action protocol](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs) and [hard safety floor](https://github.com/Valen-Team/open-skydive/blob/main/src/safety-floor.mjs) validate every model output before dispatch.
