---
title: "测试与实录复现"
description: "运行 Open Skydive 单元、UI、桌面、单/双脑与隔离 X11 自动化测试，回放合成语音并复现独立 Chromium 与桌面工作流实录。"
---

# 测试与实录复现

使用 Node.js 22.12+（推荐 Node 24），运行 `npm ci` 和 `npx install-electron`。桌面测试均使用临时应用配置目录。[CI](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/ci.yml) 在 PR 和 `main` 推送时自动运行 `npm test`、校验两份示例手册 HTML 与 Git 一致，并在 Chrome 中构建测试最新离线画布（无需 API 密钥、语音包或桌面权限）。[发版流水线](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml)会从打标源码构建 `out/open-skydive.html` 并连同 `.sha256` 一并发布到 GitHub Releases。

## 自动化测试套件

| 命令 | 覆盖范围 |
| --- | --- |
| `npm test` | 动作协议校验、任务取消、重放保护、服务商隔离、OCR、增量语音与视觉检查 |
| `npm run doctor` | 检查 Node、Electron、语音包、离线语音播报、Tesseract OCR、显示环境与已配置服务商（加 `-- --json` 输出机器可读 JSON） |
| `npm run build:demo` | 构建 `out/open-skydive.html`（加 `-- --docs` 同步刷新 `docs/field-guide.html` 与 `docs/field-guide-zh.html`） |
| `npx playwright-core install chromium && npm run test:ui` | 中英文界面、宽屏/窄屏、只标注模式与人工接管 |
| `npm run test:moon` | 夜航现场语言切换、一句话改海报、换连座、音乐与会话隔离（配合 `SKYDIVE_POSTER_WAV=...` 可回放虚拟麦克风） |
| `npm run test:desktop` | Electron 练习画布与穿透标注层（`SKYDIVE_TEST_WAV=...` 测语音；`SKYDIVE_TEST_MODEL=1` 测真实模型） |
| `npm run test:dual-brain` | Electron 练习画布 + 本机模拟规划与 Valen 服务：部分/提前完成、重复动作恢复、超时、接管、中途改口与授权检查 |
| `npm run test:single-brain -- --audio out/sunset.wav` | 练习画布 16 kHz 虚拟麦克风语音回放（支持 `--baseline`、`--plan-only`、`--env .env --brain single\|dual`） |
| `npm run test:setup` | 会话级连接、非法 URL 拦截、私网 IP HTTP 规则、模式切换、密钥隔离与清除 |
| `npm run benchmark:streaming` | 离线配对对比普通 JSON 与流式 SSE 动作审核及派发时延 |
| `npm run benchmark:x11` | 隔离 1440 × 900 Xvfb 审批到点击时延测试 |
| `npm run benchmark:speech -- FILE.wav` | 在同一 PCM 上对比 Fast 与 Normal 语音判停位置 |
| `node tools/benchmark-suite.mjs --out-md out/bench.md` | 30 项按证据来源分层的公开基准套件，对比自动化覆盖与耗时（支持 `--skip-speech` 与 `--baseline <json>`） |
| `SKYDIVE_TEST_MODEL=1 node tools/benchmark.mjs 5` | 运行双路径[动作耗时对比](/open-skydive/reference/benchmark/) |

## 实时任务中断与 Windows 输入恢复 {#recovery-tests}

在项目根目录运行以下检查，无需服务商密钥。第一组模拟实时会话事件，检查只读追问、暂停控件和 Qwen Live。第二组检查本机输入框核验、任务中断和 Chromium 中的恢复对话框。

```sh
node --test tests/live-follow-up.test.mjs tests/live-interruption.test.mjs tests/live-paused-ui.test.mjs tests/qwen-live.test.mjs
node --test tests/recovery-editor.test.mjs tests/windows-input-verifier.test.mjs tests/ax-windows.test.mjs tests/session.test.mjs tests/voice-input-guard.test.mjs
node tools/check-recovery-ui.mjs
```

上述检查使用模拟服务和控件。要在一次性 Windows 交互桌面上测试真实控件，请参阅 [UIA 集成测试（英文）](https://github.com/Valen-Team/open-skydive/blob/v0.6.4/docs/windows-input-verifier.md#testing)。

## 隔离 X11 原生桌面测试

安装 `Xvfb`、`xauth`、`xdotool`、`libXtst` 与合成器（`xcompmgr`），务必在独立空白显示器上运行，切勿直接对日常桌面运行：

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run test:x11'
```

- 加 `SKYDIVE_TEST_OCR=1` 验证选区外同名按钮拦截与移动指针后 OCR 二次核验。
- 加 `SKYDIVE_TEST_MODEL=1` 向已配置模型发送虚拟屏幕（或 OCR 标签）验证实时标注坐标。
- 设置 `SKYDIVE_TEST_EXECUTABLE=/path/to/open-skydive` 可针对解压后的 Linux 安装包执行相同校验。

## 练习画布语音回放 {#single-model-voice-replay}

安装本地语音包（`npm run voice:install`）和带 Flite 的 FFmpeg，生成带前导静音的合成指令：

```sh
mkdir -p out
ffmpeg -f lavfi -i "flite=text='Click Sunset':voice=rms" -af 'adelay=5400:all=1,apad=pad_dur=5' -ar 16000 -ac 1 out/sunset.wav
npm run test:single-brain -- --audio out/sunset.wav --baseline
npm run test:single-brain -- --audio out/sunset.wav
```

使用 `.env` 中的 `DEEPSEEK_API_KEY` 测试真实单脑 / 双脑视觉规划：

```sh
npm run test:single-brain -- --audio out/sunset.wav --env .env --brain single
npm run test:single-brain -- --audio out/sunset.wav --env .env --brain dual
```

## 独立 Chromium 浏览器语音控制 {#voice-control-of-a-separate-chromium-browser}

[`tools/benchmark-browser.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/benchmark-browser.mjs) 在隔离 1440 × 900 Xvfb 上用独立临时配置同时启动 Chromium 与 Open Skydive。仅 `--probe` 不发模型请求；`--brain single` / `dual` 会向视觉模型发送计费请求：

```sh
mkdir -p out
export CHROMIUM=/absolute/path/to/chrome
ffmpeg -f lavfi -i "flite=text='Click on Active then click on Completed then click on All':voice=rms" \
  -af 'adelay=1300:all=1,apad=pad_dur=2' -ar 16000 -ac 1 out/todos.wav

browser_trial() {
  xvfb-run -a -s "-screen 0 1440x900x24" sh -c '
    xcompmgr -n &
    SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/benchmark-browser.mjs --browser "$CHROMIUM" "$@"
  ' sh "$@"
}

browser_trial --task todos --probe
browser_trial --task todos --env .env --audio out/todos.wav --brain single --record out/single.mp4
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider valen --record out/dual.mp4
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider planner
browser_trial --task todos --env .env --audio out/todos.wav --brain dual --decider jev
```

加上 `--task settings --sequence Appearance,Performance,System` 可测 Chrome 设置导航；加 `--typed` 运行文字多步测试；配合本地 TodoMVC 快照加 `--disturbance clock|refresh|dialog` 可验证时钟、刷新位移与弹窗遮挡干扰处理。

## DeepSeek 截图与本地 OCR 对比 {#deepseek-screenshot-and-ocr-comparison}

用 FFmpeg 生成合成按钮图并交替测试直接截图与本地 OCR 文本路径（需配置 `DEEPSEEK_API_KEY`）：

```sh
mkdir -p out
ffmpeg -f lavfi -i "color=c=0xeff3f9:s=1000x600,drawbox=x=80:y=240:w=390:h=150:c=0x2156bf:t=fill,drawbox=x=530:y=240:w=390:h=150:c=0x2156bf:t=fill,drawtext=text='Morning slot':x=140:y=290:fontsize=42:fontcolor=white,drawtext=text='Evening slot':x=590:y=290:fontsize=42:fontcolor=white" -frames:v 1 -threads 1 -q:v 2 out/slots.jpg
node tools/benchmark-deepseek-input.mjs --env .env --image out/slots.jpg --rounds 4
```

## 复现桌面工作流与浏览器实录

- **工作坊改约（语音 + 接管，离线）：**

```sh
mkdir -p out
ffmpeg -f lavfi -i 'flite=text=Click morning slot:voice=rms' \
  -af 'adelay=500,apad=pad_dur=3,atempo=0.94' -ar 16000 -ac 1 out/agenda.wav
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY npm run demo:workflow -- agenda'
```

- **跨窗口供应商比价（OCR + DeepSeek 文本）：**

```sh
xvfb-run -a -s "-screen 0 1440x900x24" sh -c \
  'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY SKYDIVE_TEST_MODEL=1 npm run demo:workflow -- quotes'
```

- **真实 Chromium 查找演示（纯本地，无远程模型）：**

```sh
npx playwright-core install chromium
xvfb-run -a -s "-screen 0 1280x800x24" sh -c 'xcompmgr -n & SKYDIVE_PRIVATE_XVFB=$DISPLAY node tools/demo-native.mjs'
```

运行前设置 `SKYDIVE_DEMO_LANG=zh` 可录制中文版本。完整参数与本地 ASR 对齐脚本见仓库 [`docs/testing.md`](https://github.com/Valen-Team/open-skydive/blob/main/docs/testing.md)。
