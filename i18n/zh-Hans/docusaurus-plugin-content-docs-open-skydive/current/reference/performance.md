---
title: "性能测试"
description: "Linux X11 确认到点击耗时、同画面 OCR 复用、在线模型延迟、本地语音判停与复测步骤。"
---

# 性能测试

## 0.4.0 预览版

### 跨窗口单击延迟

在隔离的 1440 × 900 Linux X11 显示器上，于相距 1,079 像素的两个窗口按钮间交替点击（2 次预热 + 12 次实测），从确认回调开始计时到目标窗口收到受信任点击事件结束（不含语音、网络模型和人工确认耗时）：

| 版本 | 命中 | 点击 p50 | 点击 p95 |
| --- | ---: | ---: | ---: |
| [0.3.0 源码（`3ed71fa`）](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-before-next.json) | 12/12 | 59.1 ms | 61.4 ms |
| [0.4.0 预览源码](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-after-next.json) | 12/12 | 25.9 ms | 27.5 ms |
| [0.4.0 预览 DEB 包](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/x11-deb-04.json) | 12/12 | 27.4 ms | 34.6 ms |

Linux 快速单击将稳定等待缩至 8 ms、按键保持缩至 16 ms，中位耗时降低 56%，同时保留落点位置、显示器归属和接管信号检查。OCR 点击、双击、拖拽以及 macOS/Windows 保持原有时序。

### 同画面 OCR 复用

使用 [`tools/benchmark-ocr.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-ocr.mjs) 与 PATH 上的 Tesseract 英文包对 [800 × 560 内存测试图](https://github.com/Valen-Team/open-skydive/blob/main/tests/note.jpg) 跑 12 轮复测（[原始数据](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/ocr-next.json)）：

| 读取方式 | p50 | p95 |
| --- | ---: | ---: |
| 两次 Tesseract 识别 | 279.101 ms | 328.932 ms |
| 首次识别 + 计算摘要 | 278.676 ms | 326.508 ms |
| 同图像同语言命中复用 | 0.091 ms | 0.155 ms |

每次桌面核查都会重新截屏，内存仅保留最近一条 SHA-256 摘要及其文本框最多 3.5 秒；任意字节或语言变化即触发重新识别（上表不含截图耗时）。

### 在线模型单次实测

在合成 Save note 画面上（各跑一次，不同网络路径，不发出真实输入）：

- DeepSeek Vision 耗时 **673 ms** 返回正确动作建议。
- Gemini Live 已建连通道耗时 **891 ms**（WebSocket 建连另耗 **759 ms**）。
- 合成英文语音在本地判停结束后并发跑 OCR 与 Gemini Live 规划，**1,323 ms** 定位目标按钮。

如需代理，启动前在 shell 中导出 `HTTPS_PROXY`（及可选 `NO_PROXY`）。

## v0.3.0 早期测试

### Linux X11 单击（0.2.0 → 0.3.0）

| 版本 | 命中 | 指针到达 p50 | 点击 p50 | 点击 p95 |
| --- | ---: | ---: | ---: | ---: |
| [0.2.0](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/before-x11.json) | 12/12 | 282.7 ms | 352.3 ms | 358.4 ms |
| [0.3.0 源码](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/after-x11.json) | 12/12 | 1.4 ms | 58.5 ms | 63.0 ms |
| [0.3.0 正式 DEB](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/deb-x11.json) | 12/12 | 1.2 ms | 58.8 ms | 63.1 ms |

普通目标改为直接定位后，确认到点击中位耗时下降 83%，仍保留拖拽轨迹、接管与落点校验。

### 本地语音判停与常驻缓存

- 在[六段 16 kHz 合成语音回放](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/speech03.json)中，尾静默阈值由 550 ms（适中）调至 320 ms（快速）可使首个最终转写提前 150–300 ms；句中常有停顿时建议保持「适中」。
- 关闭麦克风后在内存中缓存识别模型 45 秒（[`desktop/speech-pool.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech-pool.mjs)），在 DEB 解压包中将二次开启就绪耗时由 **4,282 ms** 降至 **1 ms 以内**。

## 复测命令

仅在隔离 Linux Xvfb 环境运行（依赖清单见[测试与实录复现](/zh-Hans/open-skydive/reference/testing/)）：

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/benchmark-x11.mjs'
node tools/benchmark-speech.mjs voice.wav rms-Click_morning_slot.wav
SKYDIVE_TIMINGS=1 SKYDIVE_TEST_WAV=voice.wav node tools/check-desktop.mjs
```
