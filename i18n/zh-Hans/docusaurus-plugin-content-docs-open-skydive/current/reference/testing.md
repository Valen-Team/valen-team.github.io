---
title: "测试与实录复现"
description: "运行单元、UI、桌面与隔离 X11 自动化测试，并复现 v0.3.0 桌面工作流与 Chromium 检索实录。"
---

# 测试与实录复现

使用 Node 22.12+（或 Node 24）运行 `npm ci` 和 `npx install-electron`。桌面测试自动使用临时配置目录；浏览器画布构建为无远端依赖的单文件 HTML。

## 自动化测试命令

| 命令 | 覆盖范围 |
| --- | --- |
| `npm test` | 参数校验、取消、防重放、服务商隔离、OCR 与 Realtime 事件 |
| `npm run build:demo` | 在 `out/` 构建单文件 HTML（加 `-- --docs` 同步刷新 README 下载文件） |
| `npx playwright-core install chromium && npm run test:ui` | 中英文界面、宽窄屏、只标注模式与接管 |
| `npm run test:desktop` | Electron 练习画布与标注叠加层 |
| `npm run test:setup` | 临时连接、非法地址拦截、模式切换、密钥隔离与清除 |
| `npm run benchmark:x11` | 私有 1440 × 900 Xvfb 下的[确认到点击测速](/zh-Hans/open-skydive/reference/performance/) |
| `npm run benchmark:speech -- FILE.wav` | 对比同一 PCM 音频在不同速度档位下的判停时间 |
| `SKYDIVE_TEST_WAV=/path/to/command.wav npm run test:desktop` | 安装语音包后用模拟麦克风测试语音触发 |
| `SKYDIVE_TEST_MODEL=1 npm run test:desktop` | 在练习画布上实测在线模型决策与核验 |
| `SKYDIVE_TEST_MODEL=1 node tools/benchmark.mjs 5` | 双路径[动作耗时对比](/zh-Hans/open-skydive/reference/benchmark/) |

## 隔离 X11 原生测试

需安装 `Xvfb`、`xauth`、`xdotool`、`libXtst` 与合成器（`xcompmgr`）。务必在独立空显示器上运行，切勿在个人桌面上执行：

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run test:x11'
```

- 附加 `SKYDIVE_TEST_OCR=1` 可验证干扰按钮拦截及鼠标到位后二次 OCR 核验。
- 设置 `SKYDIVE_TEST_EXECUTABLE` 指向解压后的 Linux 二进制绝对路径，可对打包产物直接执行测试。

## 复现 v0.3.0 两段桌面实录

需要 1440 × 900 空 Xvfb 显示器、`xcompmgr`、`xdotool`、Tesseract 英文包、FFmpeg（`x11grab`、`libx264`、`flite`）并先执行 `npm run voice:install`。

### 会议改期（离线语音 + 人工接管）

```sh
mkdir -p out
ffmpeg -f lavfi -i 'flite=text=Click morning slot:voice=rms' \
  -af 'adelay=500,apad=pad_dur=3,atempo=0.94' -ar 16000 -ac 1 out/agenda.wav
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run demo:workflow -- agenda'
```

将语音按麦克风时间戳混入视频：

```sh
delay=$(node -p "require('./out/workflows/agenda-run.json').events.find(e => e.event==='microphone').ms")
ffmpeg -i out/workflows/agenda-raw.mp4 -i out/agenda.wav \
  -filter_complex "[1:a]adelay=$delay,apad[a]" -map 0:v -map '[a]' \
  -c:v copy -c:a aac -b:a 96k -shortest -movflags +faststart out/agenda.mp4
```

### 跨窗口比价填表（OCR + DeepSeek）

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY SKYDIVE_TEST_MODEL=1 npm run demo:workflow -- quotes'
```

v0.3.0 实录全程共执行 **8 个动作、耗时 17.70 秒**（上报 10,303 tokens），并在保存前后独立核对供应商、总额与交期。

## 复现 Chromium 原生查找实录

无需远程模型，在独立 1280 × 800 显示器运行 [`tools/demo-native.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/demo-native.mjs)：

```sh
npx playwright-core install chromium
xvfb-run -a -s "-screen 0 1280x800x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/demo-native.mjs'
```

录制中文版请在运行前设置 `SKYDIVE_DEMO_LANG=zh`。
