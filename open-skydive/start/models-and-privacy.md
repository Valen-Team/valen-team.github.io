---
title: "Models, Single/Dual & privacy"
description: "Configure DeepSeek Vision, OpenAI, Anthropic Claude, OpenRouter, Ollama, LM Studio or compatible services, choose Single or Dual execution mode, inspect data flow and run from source."
---

# Models, Single/Dual & privacy

## Configure a vision model

From the practice canvas, click **Home** to return to the launch screen. The launch screen keeps **DeepSeek**, **OpenAI** and **Custom endpoint** available even after you connect a model. Open **More settings → Model connection** to see all providers.

- **DeepSeek Vision (default at first launch):** Selects DeepSeek V4.1 Flash (`deepseek-flash`) automatically. Paste your key from [DeepSeek API keys](https://platform.deepseek.com/api_keys) and click **Test connection**.
- **OpenAI:** Click **OpenAI** at launch or select **OpenAI** in **Model connection**. Choose `gpt-6.1-terra` (default), `gpt-6-luna`, `gpt-6.2-sol`, or **Enter model ID** (requires image input and JSON output on the Responses API), and paste a key from [OpenAI API keys](https://platform.openai.com/api-keys).
- **Custom endpoint:** Choose **Custom endpoint** at launch or in **Model connection**. Enter its **Base URL** (e.g. `https://api.example.com/v1`), exact **Model ID**, **API key**, and the **API protocol** documented by the provider: **Responses** uses `/v1/responses` for vision and **Chat Completions** uses `/v1/chat/completions`. With **Responses**, `deepseek-v4.1-flash` (or a four-digit variant such as `deepseek-v4.1-flash-1214`) uses the local OCR text path; if your deployment accepts image input, choose **Chat Completions** to use vision.
- **Anthropic Claude, OpenRouter, Ollama & LM Studio:** Each has its own provider option in **Model connection**. For Ollama or LM Studio, start the local server, enter the installed vision model ID, use the prefilled local URL, and leave the key blank if your local server allows keyless requests.

**HTTP and private-network endpoints:** Public remote endpoints require HTTPS. HTTP is allowed on `localhost` / `127.0.0.1` and private-network IP literals (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`) for local proxies, Ollama and LM Studio — note that HTTP sends the API key and request data unencrypted, and hostname-based HTTP remains restricted to `localhost`.

:::note Upgrading from v0.5.0
If you entered an OpenAI model ID manually in v0.5.0, verify that it is still available. If not, choose **OpenAI** at launch, pick a model your key can access, run **Test connection**, then click **Apply connection**.
:::

### Test, share scope and key storage

1. Click **Test connection**, then **Apply connection** / **Use connection** once it passes. Official DeepSeek, OpenAI and custom **Chat Completions** tests send a built-in test image with a fixed text prompt without capturing your desktop; other providers are checked with a text prompt.
2. Set **Target** to **Primary display** or use **Select area** to limit screenshots to a smaller region, review the sharing notice, and click **Allow screenshots & control**.
3. By default, keys stay in memory until you quit. When your OS supports encryption, you can select **Remember with system encryption** (on macOS, click **Unlock saved connection** on later launches). Applying a new connection replaces any saved one.

![Launch screen with Single, Dual, speech download and practice canvas](/img/open-skydive/launch-en.png)

## Choose Single or Dual execution

Select **Single** or **Dual** on the launch screen or under **Execution mode** in controls:

- **Single:** One vision model plans each next step directly. Start here for the simplest setup and lowest request count.
  - **Group keyboard approvals (opt-in, off by default):** For typed **Single** tasks, turn this on in **Speech and action options**. After clicking **Allow typing group**, the current command can run consecutive typing, select-all, Tab and arrow navigation inside the same focused app. Any click, Enter key or flagged action still requires separate approval and ends the group; switching apps, submitting a new command or taking over also clears it.
- **Dual:** In addition to the vision planner, Dual sends workspace screenshots and speech transcripts to an independent decision model — **Valen 4B** (`valen-4b`) by default — to check voice intent, independently locate click targets on the unmarked frame, assess risk and verify visible results. A disagreement blocks the click, and desktop clicks still require your approval. Changing your planner model preserves separate decision provider settings.

Set `SKYDIVE_DUAL_DECIDER` in the launch environment (or `.env` in a source checkout) and restart to change the decision provider:

| `SKYDIVE_DUAL_DECIDER` | Destination and model |
| --- | --- |
| `valen` (default) | Hosted Valen (`https://api.valen-team.workers.dev`) or `VALEN_API_URL`, using `VALEN_MODEL` (default `valen-4b` in Dual) and optional `VALEN_API_KEY`. |
| `decisions` | Any independent `/v1/decisions` server supporting `choice` and `bbox` (`DECISION_BASE_URL`, `DECISION_MODEL`, optional `DECISION_API_KEY`). |
| `jev` | Direct TypeSafe `/v1/systemone` with your own `TYPESAFE_API_KEY` (or `JEV_API_KEY`) and `JEV_MODEL` (default `jev-latest`). |
| `planner` | Re-reads the unmarked target with the same planner model; no separate decision service. |

During a task, say **“Revise: keep the title but use the evening slot.”** (or in Chinese, **“改口，标题照旧，改选晚场”**). A recognized revision invalidates pending approvals and replans from the current screen.

**Upgrading from v0.4.0?** Speech recognition now runs locally via the optional Sherpa ONNX speech pack. Direct audio connections to **Gemini Live** and **OpenAI Realtime** have been removed. If you previously saved a Gemini connection, choose a supported provider in **More settings → Model connection** and test the new connection.

## Privacy policy {#privacy-policy}

Open Skydive does not include analytics, crash reporting or background telemetry. This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it:

- **Offline practice and local commands:** Speech recognition (Sherpa ONNX) and local OCR (Tesseract) run locally on your machine with zero network requests.
- **Optional speech pack download:** Clicking **Download speech pack** (or running `install-voice`) fetches the pinned Sherpa ONNX model archive from [GitHub Releases](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) (or user-configured `SKYDIVE_GITHUB_MIRRORS` / `SKYDIVE_VOICE_URL`).
- **User-selected model providers:** When you connect and enable a remote model, Open Skydive sends only the inputs required for the active mode (detailed in the table below) to the endpoint you selected — such as [DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), [OpenAI](https://openai.com/policies/privacy-policy/), [Anthropic](https://www.anthropic.com/legal/privacy), [OpenRouter](https://openrouter.ai/privacy), the hosted Valen-Decision service in Dual/MCP mode, or your own local/custom endpoint. API keys stay in memory by default unless you opt into OS-encrypted storage.

### What data each mode sends

| Mode | Data sent to the provider |
| --- | --- |
| Local commands | None. Optional Tesseract OCR and Sherpa ONNX speech recognition run locally on your computer. |
| Valen-Decision (Dual default & MCP) | Sends workspace screenshots and transcripts/instructions to `https://api.valen-team.workers.dev` (or your `VALEN_API_URL`) for intent routing, `bbox` target localization, risk scoring and result checks. No API key required on the default endpoint. |
| DeepSeek Vision (`deepseek-flash`) | Sends screenshots, instructions, partial transcripts and recent actions to DeepSeek. With optional early prelocation enabled, opening the mic sends one screenshot before speech. Speech stays local. |
| OpenAI / Anthropic / OpenRouter / Compatible vision | Sends screenshots, instructions, partial transcripts and recent actions to the selected provider endpoint. Speech stays local. |
| Ollama / LM Studio | Sends screenshots and instructions only to your local server (or private-IP LAN server on updated `main`). |
| DeepSeek Flash text (`deepseek-v4.1-flash`) | Sends instructions, recent history and text with bounding boxes from local Tesseract OCR (or canvas controls). Desktop use requires Tesseract; optional goal verification uses `SKYDIVE_GOAL_DECIDER` (default off; Valen or Jev when enabled). |

A failed text request never falls back to a screenshot model automatically. Expand the task summary to inspect elapsed time, action counts and reported token usage. **Forget history** clears recent conversation history; **Clear connection** removes the saved connection and restores launch configuration.

## Use from coding agents (MCP)

Open Skydive ships a zero-dependency stdio MCP server (`desktop/mcp.mjs`) for **Claude Code**, **Codex**, **Cursor** and **OpenCode**. See the full [MCP setup & tool reference](/open-skydive/start/mcp/).

## Run from source

Requires a graphical desktop, **Node.js 22.12+** and npm (keep optional platform dependencies enabled):

```sh
git clone https://github.com/Valen-Team/open-skydive.git
cd open-skydive
npm ci
npx install-electron
npm start
```

Useful commands:

- `npm run doctor` — check local Node, Electron, speech pack, Tesseract OCR, display and configured providers
- `npm run mcp` — run the stdio MCP server (`desktop/mcp.mjs`)
- `npm run demo` — launch the browser practice canvas locally
- `npm run build:demo` — rebuild the standalone single-file HTML canvas
- `npm run voice:install` — download and verify the local English + Mandarin speech pack
- Launch-time configuration variables are documented in [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example). Keep credentials out of version control and distributable packages.

For unit, UI, desktop, dual-brain, single-brain and isolated X11 tests, see [Testing & demos](/open-skydive/reference/testing/). For building macOS, Windows and Linux installers from source, see [Packages & permissions](/open-skydive/start/packaging/#build-from-source).

The [session controller](https://github.com/Valen-Team/open-skydive/blob/main/src/session.mjs) rejects stale approvals and limits model tasks to 12 planning rounds and 36 actions. The [action protocol](https://github.com/Valen-Team/open-skydive/blob/main/src/actions.mjs) validates every model output before dispatch.
