---
title: "Evidence & design"
description: "Public behavioral targets, static REA inspection evidence and Open Skydive's reimplemented desktop control architecture."
---

# Evidence and implementation choices

The public [announcement](https://openai.com/index/meet-skydive/) and [interaction guide](https://learn.chatgpt.com/codex/features/skydive) describe the Mac experience on December 14, 2026 and were used to define observable behavior targets. [REA 7.1.0](https://github.com/morluto/rea/releases/tag/rea-agents-7.1.0) supplied static inventory, Apple bundle and Mach-O inspection evidence. No OpenAI executable, artwork, private protocol, credentials or original source files are distributed in Open Skydive.

## What was inspected

The [official arm64 distribution](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1212.21740.zip) was checked against the Homebrew cask digest for `26.1212.21740`:

- Outer ZIP SHA-256: `ffde48e78773064dd022d03b3e2403a935cad306ffc6437ca4a39e9385e28103`
- Inner app identifier: `Skydive 26.1213.1002518`
- Arm64 executable SHA-256: `c6dfa0abf5501b8c53484a120be7c5f487249180c50e381c9316dc7205dcf172`

| Evidence | Observation | Scope |
| --- | --- | --- |
| REA inventory `ev_2bfbb87c730949b2acdb9450a45b97d047416f3711b447573589ac46cd0defda` | Nested app contains a native executable, `Info.plist` and `LiveKitWebRTC.framework`. | Regular files and directories extracted for analysis; symlinks and original permissions not recreated. |
| REA Apple graph `ev_95313247444f162dca568edee2abbedb8618ec3c3e3c20b1fc14a1ad1faec26a` | macOS application root with nested framework and executable candidate in `Contents/MacOS`. | Bundle organization only. |
| REA function starts `ev_cfcccb796610d07ff9013f4ddfa3cbb3a6b7f976601a2393e18967bc8c9181e1` | Executable declares 77,221 function starts. | Mach-O table count only; no performance or call-path claims. |
| Local metadata inspection | `ScreenCaptureKit` and `LiveKitWebRTC` load paths at offsets `0x1e58` and `0x11c0`; symbol names include `PhysicalInputMonitor`, `DesktopDrawingOverlay` and `HeldInputRelease`. | Informed test targets; runtime behavior checked against the public guide. |

No authenticated Skydive session was observed.

## Reproducing the inventory

With a compatible Node runtime and the REA CLI installed, point `SKY` to the local `Skydive.app` under `ChatGPT.app/Contents/Resources`:

```sh
rea inspect-artifact "$SKY" --detail summary --evidence_output "$PWD/inventory.json" --json
rea inspect-macho-function-starts "$SKY/Contents/MacOS/Skydive" --json
```

## Reimplemented behavior in Open Skydive

| Public behavior | Open Skydive implementation |
| --- | --- |
| Speak or type and redirect a task | Local streaming speech recognition (Sherpa ONNX). Stable clauses can start a step while the user continues speaking; a newer request or revision cancels the previous action queue. |
| Take over with input | Pointer or external keyboard activity interrupts work. Resume is explicit; stop invalidates pending approvals; double `Esc` within one second exits desktop control. |
| On-screen teaching | Click-through overlay draws labels, ellipses, rectangles, arrows and paths. **Guide only** rejects actuating actions. |
| Continuous observation | Local capture during an active voice task supplies a recent frame for each visual decision. With separate consent, DeepSeek Vision can pre-index controls when the mic opens. |
| Independent click check | **Dual** mode independently locates the click target and checks risk on the unmarked frame (using Valen 4B by default, or the same planner / custom decision provider). A mismatch or timeout cancels the click. |
| Sensitive actions | Default desktop review for clicks, typing, key presses and drags. Navigation and scrolling may run immediately. |

See [Performance & duplex checks](/open-skydive/reference/performance/) for architectural details and measurements, and [`docs/observations.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/observations.md) for the source document.
