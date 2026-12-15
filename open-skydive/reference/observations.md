---
title: "Evidence & design"
description: "Public behavioral observations, static REA inspection records and independent implementation boundaries of Open Skydive."
---

# Evidence and implementation choices

Open Skydive is an independent open-source implementation inspired by the public [OpenAI Skydive announcement](https://openai.com/index/meet-skydive/) and [interaction guide](https://learn.chatgpt.com/codex/features/skydive). [REA 7.1.0](https://github.com/morluto/rea/releases/tag/rea-agents-7.1.0) supplied static inventory, Apple bundle and Mach-O inspection records. No OpenAI executable, artwork, private protocol, credentials or original source files are distributed in Open Skydive.

## Reimplemented behavior

| Public behavior | Open Skydive |
| --- | --- |
| Speak or type and redirect a task | Local streaming speech recognition (Sherpa ONNX) or public Realtime audio. A newer request cancels the previous action queue. |
| Take over with input | Pointer activity or external keyboard activity interrupts work. Resume is explicit. Stop invalidates outstanding approvals. Pressing **Esc** twice within 1 second exits desktop control. |
| On-screen teaching | A click-through overlay draws labels, ellipses, rectangles, arrows and paths. **Guide only** rejects actuating actions. |
| Continuous observation | Realtime can send changed image samples while listening and acting; Responses samples one frame per decision; text mode sends local OCR boxes or structured practice controls. |
| Sensitive actions | Default desktop review for clicks, typing, keyboard shortcuts and drags. Navigation and scrolling can run via local shortcuts with review rules intact. |

## Static inspection summary

Public artifact checks were reproduced against the published macOS arm64 distribution (`26.1212.21740`, outer ZIP SHA-256 `ffde48e78773064dd022d03b3e2403a935cad306ffc6437ca4a39e9385e28103`, inner executable SHA-256 `c6dfa0abf5501b8c53484a120be7c5f487249180c50e381c9316dc7205dcf172`):

| Evidence | Observation | Scope |
| --- | --- | --- |
| REA inventory | Nested app contains a native executable, `Info.plist` and `LiveKitWebRTC.framework`. | Regular files and directories extracted for static analysis. |
| REA Apple graph | macOS application root with a nested framework and executable candidate in `Contents/MacOS`. | Bundle organization only. |
| REA function starts | Executable declares 77,221 function starts. | Static Mach-O table count only; no performance or call-path claims. |
| Metadata strings | Load paths for `ScreenCaptureKit` and `LiveKitWebRTC`, plus symbol names such as `PhysicalInputMonitor`, `DesktopDrawingOverlay` and `HeldInputRelease`. | Informed test coverage; runtime behavior was designed from the public guide. |

To reproduce the REA static inventory locally against an unpacked bundle directory `$SKY`:

```sh
rea inspect-artifact "$SKY" --detail summary --evidence_output "$PWD/inventory.json" --json
rea inspect-macho-function-starts "$SKY/Contents/MacOS/Skydive" --json
```

All streaming transports, safety checks, models and timings in Open Skydive are implemented independently from public APIs and open-source local runtimes.
