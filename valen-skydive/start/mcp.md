---
title: "MCP for coding agents"
description: "Set up the standalone MCP server from source, check capture permissions and use cropped images with local OCR."
---

# Use Valen Skydive from coding agents (MCP)

**Run standalone MCP from a source checkout.** The desktop app has no built-in MCP bridge.

**Standalone tools can capture the entire screen.** The desktop app's selection and privacy settings do not limit this capture. To share only a region, crop the image first and supply a local file via `image_path` or a base64 data URL via `image_url`. The MCP client receives the image and any requested local OCR results from `skydive_observe`.

## Check permissions and generate client config

Use **Node.js 22.12+** and a [source checkout](https://github.com/Valen-Team/valen-skydive). Replace `/path/to/valen-skydive` with the absolute path to your checkout. Check status first. This command does not capture the screen, upload images or print credentials.

```sh
node /path/to/valen-skydive/desktop/mcp.mjs --status
```

- Expect `bridge.source` to be `none` and `bridge.online` to be `false` by default. A `permissions.observe` value of `standalone-full-screen` means tools can capture the full screen.
- To block standalone capture, set `SKYDIVE_MCP_BRIDGE_ONLY=1` in the MCP server process launched by your client. Run `--status` in the same environment. Without an external bridge, expect `permissions.observe` to be `blocked-bridge-unavailable`. You can still supply an image to `skydive_observe`.

Preview the configuration for your client. The generated examples allow standalone capture by default and omit the environment setting above. See the [agent setup guide](https://github.com/Valen-Team/valen-skydive/blob/main/skills/valen-skydive/SKILL.md) for guided configuration.

```sh
node /path/to/valen-skydive/desktop/mcp.mjs --print-config claude
node /path/to/valen-skydive/desktop/mcp.mjs --print-config codex
node /path/to/valen-skydive/desktop/mcp.mjs --print-config cursor
node /path/to/valen-skydive/desktop/mcp.mjs --print-config opencode
```

On Linux, standalone capture uses X11 with ImageMagick's `import` or `scrot`. For local OCR, install Tesseract and the language data you need.

### Claude Code

```sh
claude mcp add valen-skydive -- node /path/to/valen-skydive/desktop/mcp.mjs
```

### Codex (`~/.codex/config.toml`)

```toml
[mcp_servers.valen-skydive]
command = "node"
args = ["/path/to/valen-skydive/desktop/mcp.mjs"]
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "valen-skydive": {
      "command": "node",
      "args": ["/path/to/valen-skydive/desktop/mcp.mjs"]
    }
  }
}
```

### OpenCode

Check your version with `opencode --version` before choosing a setup method:

- **OpenCode 2** saves the server in the current project by default. To enable Valen Skydive across all projects, insert `--global` before `--`.
- **OpenCode 1.19.6** writes to your user configuration. To limit access to one project, use the manual JSON setup below.

Run the command from the project where you want to use Valen Skydive (replacing `/path/to/valen-skydive` with the absolute path to your checkout):

```sh
opencode mcp add valen-skydive -- node /path/to/valen-skydive/desktop/mcp.mjs
```

For manual project-scoped setup, merge this entry into `opencode.json` or `opencode.jsonc`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "valen-skydive": {
        "type": "local",
        "command": ["node", "/path/to/valen-skydive/desktop/mcp.mjs"]
      }
    }
  }
}
```

After either setup method, verify the connection from the same project with `opencode mcp list` and look for `valen-skydive` marked `connected` (if OpenCode 2 initially reports `No MCP servers configured`, wait a moment and run it again).

## Tools

`skydive_locate`, `skydive_decide` and `skydive_verify` send prompts and any images they use to `VALEN_API_URL`, a hosted service by default. Supplying a cropped file or blocking capture still allows these requests. Configure a local endpoint before using sensitive material.

| Tool | Standalone behavior |
| --- | --- |
| `skydive_observe` | Reads a supplied image (`supplied-image`) or requests a screen capture (`full-screen`). Set `include_ocr: true` for local OCR. Native captures also support OCR frame deltas (`frame_delta: true`, `base_frame_ids`). |
| `skydive_locate` | Finds a control by description and returns normalized coordinates and confidence. With `annotate: true`, it can return a proposed mark without drawing it. |
| `skydive_decide` | Answers 1–8 questions about an image or text. For text only, pass `text` and omit image inputs and `include_screen`. |
| `skydive_verify` | Checks an expected outcome and returns `verified`, `failed` or `uncertain`. With OCR enabled, it also sends up to 80 text labels and coordinates to the endpoint. |
| `skydive_annotate` | Validates a proposed annotation without drawing on the screen. |
| `skydive_act` | Previews actions by default (`live: false`). Commands that locate text can still capture the screen for OCR during a dry run. Without a bridge, `live: true` fails. |
| `skydive_stop` | Cancels pending MCP requests. |

### Check the connection with a test image

1. Ask the client to call `skydive_observe` with `{"image_path": "/path/to/valen-skydive/tests/note.jpg"}`. Check that `captureScope` is `supplied-image`.
2. Call `skydive_act` with `{"command":"scroll down","live":false}`. Expect `"mode": "dry-run"` and no scrolling on the desktop.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `VALEN_API_URL` | `https://api.valen-team.workers.dev` | Valen-Decision base URL (free hosted API, keyed API, or local ONNX / GGUF / vLLM / SGLang server). |
| `VALEN_MODEL` | `valen-2b` | Default Valen-Decision model ID (`valen-0.8b`, `valen-2b`, `valen-4b`, or local model). |
| `VALEN_API_KEY` | *(none)* | Optional Bearer token when using a keyed Valen endpoint. |
| `SKYDIVE_OCR_LANG` | `eng` | Default Tesseract language code (for example `eng+chi_sim`). |
| `SKYDIVE_MCP_BRIDGE_ONLY` | *(unset)* | Set to `1` to block standalone capture. This does not start a bridge. |
| `SKYDIVE_MCP_PORT`, `SKYDIVE_MCP_TOKEN` | *(unset)* | Used by the CLI only to connect to a separately running compatible loopback bridge (`127.0.0.1`). Setting these variables cannot enable a bridge in the desktop app. |
