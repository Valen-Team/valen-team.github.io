---
title: "快速上手与语音实录"
description: "一分钟离线体验 Open Skydive，免密钥本地控制浏览器，配置本地语音包并跟着实录复现桌面语音操作。"
---

# 快速上手与语音实录

## 1. 一分钟离线体验

**无需账号、密钥、语音包或桌面权限。** 打开 **Open Skydive 0.6.1** 点击 **一键体验**（看画布换配色、把标题改成 Golden Hour 并圈出收藏），也可以点击 **进入练习画布** 自行输入口令，或直接打开[在线交互画布](pathname:///open-skydive/demo/)、下载[单文件离线 HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.1/open-skydive.html)（仅支持页面内练习）。

![欢迎页可一键体验、设置语音或连接真实桌面](/img/open-skydive/launch-zh.png)

1. **改海报。** 打开 **♫ 夜航现场 → 海报**，粘贴这句话并按 **Enter**：

   ```text
   把海报底色换成奶油黄，日期改到8月24日，把 ALL NIGHT 贴纸贴到唱片上
   ```

   核对黄色底色、**08.24** 和唱片上的贴纸。点 **导出** 可保存可编辑的 `.excalidraw` 文件，点 **×** 返回画布。该练习完全走本地规则（[观看首次打开与上手实录](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/first-run-zh.mp4?raw=true)）。

2. **换连座。** 点开 **选座**，先输入 `选两个连座，越靠前越好`，再输入 `我们三个人坐第三排中间`，核对座位从 **A4–A5** 换到 **C4–C6**。

## 2. 不用密钥，在浏览器里查找出发时间

1. 下载[示例徒步手册](https://github.com/Valen-Team/open-skydive/blob/main/docs/field-guide-zh.html?raw=true)，用浏览器打开并放在主屏。
2. 在桌面应用的画布点击 **控制电脑 → 框选工作区**，框住网页；选择 **本地指令**，关闭 **只标注，不操作**，点击 **开启主屏控制**。
3. 点一下网页让浏览器获得焦点，在浮动控制条输入 `查找，然后输入“日落山脊”` 并按 **Enter**。
4. 核对目标窗口，分别点击 **确认执行** 允许查找快捷键和文字输入，浏览器应高亮“日落山脊”并定位到出发时间 **17:40**。

**选区与接管规则：** 框选限制截图、OCR 与指针范围，键盘输入仍发往当前焦点窗口。目标不对点 **取消**；执行中移动鼠标可暂停，核对后点 **继续执行**。按一次 **Esc** 中断当前任务并关闭麦克风，一秒内连按两次 **Esc** 退出桌面控制。已发出的操作无法撤回。

**网址直达浏览器：** 开启桌面控制和本地快捷指令后，输入 `在 Edge 打开 https://example.com` 等明确指令会直接调用已安装的浏览器打开该地址，省去视觉模型定位地址栏的步骤；模型提议的点击和打字仍遵循审批设置。

## 3. 本地快捷指令与可选语音

**本地快捷指令**在本地模式或精确命令匹配下不请求外部模型：例如 `scroll down`、`a little more`（15 秒内续滚）、`new tab`、`find on page`、`next tab`、`mark 500,500` 等会直接在本地完成。打开 **本地文字定位（OCR）**（需在 PATH 中安装 Tesseract；中文识别请安装简体中文语言包并设置 `SKYDIVE_OCR_LANG=eng+chi_sim`）后，显式带引号的标签指令（如 `circle "Save note"`）也可在本地定位并在移动指针后二次校验标签。

**可选中英文语音：** 在欢迎页点击 **设置语音 → 下载语音包**（约 134 MB [Sherpa ONNX 中英文模型](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)，下载后自动校验 SHA-256）。可按需选择麦克风输入设备并点 **开始检测**，允许收音后说几句话观察音量条（检测仅在本机运行，6 秒后自动停止）。点击 **去画布试一试**，再点麦克风即可说出指令，点波形停止收音。音频完全在本机识别：例如说“向下滚动，然后圈出出发时间”，说后半句时页面就可能已经开始滚动；中英文均支持停顿后继续说与中途改口。只想打字可跳过语音设置。

若 GitHub 下载较慢，启动前可设置 `SKYDIVE_GITHUB_MIRRORS=auto` 启用镜像测速或离线安装，详见[可选语音包](/open-skydive/start/packaging/#optional-speech-pack)。

## 4. 跟着实录用语音操作桌面应用

[按时间查看视频的全部口令与动作数](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/voice-commands.md)。前两段实录使用[最新源码版](/open-skydive/start/models-and-privacy/#run-from-source)、英文菜单与带英文数据的 Tesseract。按第 2 节框选应用，打开 **语音与操作选项 → 本地文字定位**，关闭 **只标注，不操作**，把浮动条拖到右下角后打开麦克风。

### 在 LibreOffice Impress 中编辑 PPTX

[观看实录](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/impress-voice.mp4?raw=true) — 用 LibreOffice Impress 打开 [Studio.pptx](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Studio.pptx?raw=true) 副本，让第一页画布获得焦点：

1. 说 `Press tab, then press enter, then select all`，选中标题后说 `Type chasing light, then page down`。
2. 通过 **Slide → Move → Slide Down** 把徒步照片移到湖景之后（菜单顺序因版本略有差异，请核对高亮项）。
3. 逐页修改标题、保存并从头放映，说 `Page down` 翻页，可对照[实录保存的文件](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Chasing-light.pptx?raw=true)。

### 在 JupyterLab 中导出分析报告

[观看实录](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/jupyter-voice.mp4?raw=true) — 把 [Study.ipynb](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Study.ipynb?raw=true) 下载到空目录（需要 `pandas` 和 `matplotlib`，实录使用 Matplotlib 3.10.1 附带的 `Stocks.csv`）：

1. 展开检查最上面的辅助代码格，确认可信后运行，点选 `# 01` 左侧空白区域。
2. 说 `Press up then press enter then select all`，再说 `Type market review, then click run, then press down, then press enter`。
3. 说 `Click Run, then click Run Selected Cell` 读入数据；在空白格说 `Press enter, then type prices, then click run, then press down, then press enter` 查看原始数据（确认变量名为小写 `prices`）。
4. 逐格运行直到出现两张图和 **Saved**，打开生成的 `Report.html` 对照[实录导出结果](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/Report.html?raw=true)。

### 在 LibreOffice Calc 中计算平均值

[观看实录](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/calc-averages.mp4?raw=true) — 选择 **DeepSeek 视觉 · 单脑模式**，打开 [browser-timings.xlsx](https://github.com/Valen-Team/open-skydive/blob/main/docs/examples/browser-timings.xlsx?raw=true) 并选中 **B12**，依次说：

1. 「计算单脑的平均耗时并填入当前单元格」
2. 「按一下右方向键就结束任务」
3. 确认已选中 **C12** 后，说「计算双脑的平均耗时并填入当前单元格」

两条公式应为 `=AVERAGE(B6:B11)` 和 `=AVERAGE(C6:C11)`，结果分别为 **5665.33** 和 **5650.67** ms（数据来自 [12 次打包版浏览器实测](https://github.com/Valen-Team/open-skydive/blob/main/docs/benchmarks/native-browser.json)）。

## 早期桌面工作流实录（v0.3.0）

- **跨窗口比价填单（25 秒）：** 结合本地 OCR 与 DeepSeek 对四家供应商按两天交期和 \$400 预算比价并填表（[剪辑版](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-zh.mp4) · [原始桌面录像](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/quotes-full.mp4)）。
- **保存前中途接管改约（26 秒）：** 语音选中早场后中途移动鼠标打断保存，改选 30 座晚场（[剪辑版](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-zh.mp4) · [原始桌面录像](https://github.com/Valen-Team/open-skydive/releases/download/v0.3.0/workshop-full.mp4)）。

复现脚本见[测试与实录复现](/open-skydive/reference/testing/)。

## 常见问题

- **无法控制窗口：** macOS 需在「隐私与安全性」中开启辅助功能与录屏；Windows 请先使用普通权限窗口；Linux 需要 X11、`libX11` 和 `libXtst`（Wayland 请使用练习画布）。
- **连接失败：** 检查网络、密钥、额度与模型权限。若兼容服务通过文字测试但视觉任务失败，请确认接口支持 `/v1/responses` 的图片输入与 JSON 输出。
- **定位不准：** 用 **框选工作区** 缩小选区，同时保留目标附近的文字标签。
- **语音包下载失败：** 默认直连 GitHub；若下载慢，启动前设置 `SKYDIVE_GITHUB_MIRRORS=auto` 或见[语音包离线安装](/open-skydive/start/packaging/#optional-speech-pack)。
