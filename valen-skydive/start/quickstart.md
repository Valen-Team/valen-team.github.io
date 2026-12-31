---
title: Quick start
description: Ask Valen Skydive to circle the reload button in your browser. You decide whether to click it.
mdx:
  format: mdx
---

# Quick start

[Install the desktop app](packaging.md) and have a vision model ready. You can type throughout this exercise. **Already see the floating input bar?** Skip to [Find the reload button](#first-task).

Want to try the controls first? Open the [browser preview](pathname:///valen-skydive/demo/?lang=en), click **Auto** and switch to **Guide Only**. Desktop actions require the installed app.

## Follow the setup wizard

If the wizard opens at **Connect model**, start there.

<Steps>

### System Permissions

Follow the prompts. On macOS, Screen Recording lets the app see your screen and Accessibility lets it use your mouse and keyboard. Skip the microphone if you plan to type. Return to the wizard and select **Next**.

### Connect model

Choose one option below. If you see a lock, select **Unlock saved connection**. For a temporary connection, clear **Remember configuration** before saving.

| What you have | What to choose under Connect model |
| --- | --- |
| An API key | Pick the provider, enter the key, select a model that accepts images and choose **Save & Next**. |
| A signed-in CLI such as Codex or Claude Code | Select **CLI Sign-in (No API Key)**, choose the tool and follow the prompts to apply the account. |
| Ollama or LM Studio running locally | Load a vision model in the local server, then choose **Scan local models** and select it. |

**Test connection** sends a sample image and a preset question without capturing your desktop. If local verification fails, check that the server is running and the model accepts images.

<ThemedImage alt="The connection screen offers API, local model and CLI sign-in options" sources={{light: '/img/valen-skydive/upstream/connect-en.png', dark: '/img/valen-skydive/upstream/connect-en-dark.png'}} />

### Shortcuts & Voice

Note the shortcut that brings up the bar. You can try voice later. Select **Get Started**. When the floating input bar appears, you're ready.

</Steps>

## Find the reload button {#first-task}

1. Open [example.com](https://example.com/) in your browser and wait for it to load. Close windows with private information. [Cloud models receive screenshots](models-and-privacy.md#privacy-policy).
2. Bring up the bar. Open the permissions menu on the right of the input and select **Guide Only**. New installations start in **Auto-run**. Check the current mode after an upgrade too.
3. Type the following and press **Enter**.

```text
Circle the reload button in the browser toolbar.
```

**A mark should appear around the circular arrow in the toolbar. The page should stay put.**

To try an action, switch to **Confirm Each Step** and type “Click the reload button.” Check the target. The page should reload only after you approve.

## Stop a task {#recovery}

Press **Esc** once to interrupt the task or twice to hide the bar. Completed clicks and keystrokes remain in effect. Bring the bar back to give a revised instruction.

## Troubleshooting

- **Can't find the bar?** The default shortcut is `Ctrl + Space`, or `Ctrl + Shift + Space` on Windows. If it conflicts with an input method, change it in Settings.
- **Get Started unavailable?** Return to **Connect model** and check that the model is connected and unlocked. The offline speech pack only transcribes speech.
- **Wrong target?** Make sure the browser is on the shared display. If you used **Select Workspace** in the tray menu, include the browser toolbar in your selection.
- **Can point but can't click?** Check your mode, then review [system permissions](packaging.md). On Linux, check the [desktop session](packaging.md#linux) too.

## Next steps

- **Prefer speaking?** Look up the push-to-talk shortcut in **Shortcuts & Voice**. Releasing it submits your instruction immediately.
- **Repeating a task?** Save a completed task as a workflow. Next time, type `/` in the bar to select it and check the parameters before running.
- **Want to share less of your screen?** [Select a workspace](models-and-privacy.md#privacy-policy).
