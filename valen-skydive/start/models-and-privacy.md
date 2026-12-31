---
title: Models and privacy
description: Choose who can see your screen, which area to share and when Valen Skydive should wait for approval.
---

# Models and privacy

## Choose a connection {#model-setup}

Desktop control requires a connected, unlocked vision model. During [setup](quickstart.md), choose where you want the screen processed.

| Goal | Connection | Who receives the task |
| --- | --- | --- |
| Keep images on this computer | Load a vision model in Ollama or LM Studio | Your local server. Check its address and forwarding settings to make sure inference also runs locally. |
| Use an existing subscription | Sign in through a CLI such as Codex or Claude Code | The signed-in tool and its model service. Account usage limits may apply. |
| Pick a provider | Enter an API key or configure a gateway | The selected service and its upstream providers. Match the gateway's image support and protocol (Chat Completions, Responses or Messages). |

**On a shared computer**, clear **Remember configuration** before saving to keep a new connection for this session only. The wizard selects it by default when system encryption is available. External CLIs manage their own login state.

## Who clicks? {#approval}

Open the permissions menu on the floating bar to switch modes. The app remembers your choice. Check the current mode before starting a task.

| Mode | What happens |
| --- | --- |
| Guide Only | The app marks a target. You click and type. |
| Confirm Each Step | Review the proposed action before approving it. |
| Auto-run (new installation default) | Routine actions can run immediately. Actions flagged as sensitive pause for confirmation. |

For payments, deletions or messages, use **Confirm Each Step** and check each target. Press **Esc** to [interrupt a task](quickstart.md#recovery).

## Privacy policy {#privacy-policy}

**Want to share a smaller area?** Choose **Select Workspace…** in the tray menu before submitting the task. Include the controls you need and move private windows out of that area. Keystrokes still go to the focused window.

- **Screenshots and instructions.** Model requests can include screenshots of the shared display or region, typed commands, transcripts and recent actions. Guide Only still needs an image. Your provider's retention and billing policies apply.
- **Speech.** Built-in Mandarin and English recognition processes microphone audio locally. The transcript can reach your model as a command. Typing requires no microphone.
- **Storage and network.** Saved connections use local system encryption. The app collects no usage analytics. Update checks and optional component downloads, including speech packs, contact release servers or configured mirrors.
- **Coding agents.** [Standalone MCP](mcp.md) can capture the entire screen independently of the desktop selection. To share a region, crop the image first and supply the file.

<a id="gemini-live"></a>
<a id="qwen-live"></a>

For old live voice settings and data flows, see the [0.6 archive](https://github.com/Valen-Team/valen-skydive/blob/v0.6.7/docs/getting-started.md#qwen-live).

<a id="run-from-source"></a>

[Run from source](../reference/testing.md) · [Environment variables](https://github.com/Valen-Team/valen-skydive/blob/main/.env.example)
