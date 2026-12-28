---
title: "快速上手与语音实录"
description: "一分钟离线体验 Open Skydive v0.6.7，使用悬浮胶囊与 Skywing 桌面伙伴、免 Key 预演真实桌面滚动、本机处理办公文档、1–48 离线控件编号、指向并说话、内置本机语音、全局按住说话、逐步教学与桌面语音操作。"
---

# 快速上手与语音实录

## 1. 一分钟离线体验

**无需账号、密钥、下载语音包或桌面权限。** 打开 **Open Skydive 0.6.7** 点击 **一键体验**（看画布换配色、把标题改成 Golden Hour 并圈出收藏），也可以点击 **进入练习画布** 自行输入口令，或直接打开[在线交互画布](pathname:///open-skydive/demo/)、下载[单文件离线 HTML](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive.html)（仅支持页面内练习）。顶部支持直接切换简体中文、英文、西班牙语与巴西葡萄牙语。

![欢迎页可一键体验、设置语音或连接真实桌面](/img/open-skydive/launch-zh.png)

1. **改海报。** 打开 **♫ 夜航现场 → 海报**，粘贴这句话并按 **Enter**：

   ```text
   把海报底色换成奶油黄，日期改到8月24日，把 ALL NIGHT 贴纸贴到唱片上
   ```

   核对黄色底色、**08.24** 和唱片上的贴纸。点 **导出** 可保存可编辑的 `.excalidraw` 文件，点 **×** 返回画布。该练习完全走本地规则（[观看首次打开与上手实录](https://github.com/Valen-Team/open-skydive/blob/main/docs/media/first-run-zh.mp4?raw=true)）。

2. **换连座。** 点开 **选座**，先输入 `选两个连座，越靠前越好`，再输入 `我们三个人坐第三排中间`，核对座位从 **A4–A5** 换到 **C4–C6**。

## 2. 不用密钥，在浏览器里查找出发时间

本项练习需要键盘输入，请使用 macOS、Windows 或 Linux X11（[Wayland](/open-skydive/start/packaging/#linux) 暂不支持键盘注入）。

1. 下载[示例徒步手册](https://github.com/Valen-Team/open-skydive/blob/main/docs/field-guide-zh.html?raw=true)，用浏览器打开。
2. 在桌面应用点击 **控制电脑**。连接多块显示器时可选择 **目标显示器**（欢迎页上为 **共享屏幕**），点击 **框选工作区** 框住网页（若应用无法唯一匹配显示器，请重新选择）；选择 **本地指令**，关闭 **只标注，不操作**，点击 **开启桌面控制**。
3. 点一下网页让浏览器获得焦点，在浮动控制条输入 `查找，然后输入“日落山脊”` 并按 **Enter**。
4. 核对目标窗口，分别点击 **确认执行** 允许查找快捷键和文字输入，浏览器应高亮“日落山脊”并定位到出发时间 **17:40**。

**虚拟指针、焦点与接管规则：**

- 所选显示器或框选区域会限制截图、OCR 与指针范围，键盘输入仍发往当前焦点窗口（点击可能切换焦点）。在 macOS、Windows 和 X11 上，若跟踪中的目标窗口移出共享范围，Open Skydive 会自动停止操作并提示重新选择。
- 规划期间，透明叠加层上的**蓝色指针**会标出目标，你仍可自由使用鼠标；点击时会短暂借用系统光标，仅在你未接管时归位。
- 规划期间默认忽略鼠标轻微晃动；如需移动鼠标即可中断规划，请开启 **移动鼠标即接管**。
- 按一次 **Esc** 中断当前任务并停止收音和播报，一秒内连按两次 **Esc** 退出桌面控制。已发出的操作无法撤回。

**网址直达浏览器：** 开启桌面控制和本地快捷指令后，输入 `在 Edge 打开 https://example.com` 等明确指令会直接调用已安装的浏览器打开该地址，省去视觉模型定位地址栏的步骤；模型提议的点击和打字仍遵循[审批档位](/open-skydive/start/models-and-privacy/#approval)。

**悬浮胶囊、Skywing、本机文档工具与桌面控制（v0.6.6+）：**

- **悬浮胶囊、步骤抽屉与 Skywing 桌面伙伴：** 将控制条收窄为紧凑的悬浮胶囊，实时展示当前动作、语音转写、内联审批卡与一键**停止**按钮；展开步骤抽屉可查看完整记录，也可开启原创 **Skywing** 桌面伙伴（浅色/深色主题、指针避让与点击穿透）。
- **本机文档与日历工具：** 在**设置**中按需安装独立 Python 运行环境后，即可在本机查看与编辑 Excel/CSV、Word、PowerPoint 和 PDF 文件。修改前先预览，确认后另存为副本，绝不覆盖原件。支持从文本提取日历与提醒草稿，导出 `.ics` 文件或在 macOS 上直接写入日历/提醒事项。
- **免 Key 真实桌面试用：** 在欢迎页点击 **无需账号，试用真实桌面**。第 1 步（**先预演：向下滚动一点**）只在透明覆盖层绘制蓝色虚拟指针、轨迹箭头与摘要，零系统鼠标/键盘/剪贴板/外链/网络活动，也无需辅助功能权限。第 2 步（**实际执行**）仅在真正执行一次可逆滚动时按需检查系统权限与目标窗口位置，并紧邻提供 **向上滚动（恢复原位）**。
- **离线控件编号与按名称消歧：** 在设置中单独开启 **允许在本地读取控件（辅助功能）**（与模型 AX 共享严格隔离）。说「显示编号」或按 `CommandOrControl+Shift+G` 即可按阅读顺序为最多 `48` 个可见交互控件编号，无需密钥即可按编号或按名称离线点击。同名控件（如不同面板里的多个「Save」）会附带父面板上下文提示消歧；前台切换、滚动、切换共享区或按 **Esc** 都会使编号立即失效，紧邻密码框或敏感控件的目标仍强制确认。
- **指向并说话：** 同时开启「允许在本地读取控件（辅助功能）」与「全局按住说话」后，将鼠标指向前台窗口中的具名控件，按住全局快捷键说“点击这个”（或指向起点说“把这个拖到那里”再移至终点松键），保持鼠标不动直到出现确认提示。无需截图或调用远程模型，Turbo 下仍需确认。
- **桌面斜杠指令与工作流：** 支持 `/budget calls|usd` 限制单次任务预算、`/undo` 撤回上一次已核验的 macOS 滚动或窗口布局、`/watch` 一次性本地 OCR 状态提醒、`/window` 单窗口预览并涂黑敏感区、`/handoff` 裁图交接给 Codex、`/dictate` macOS 原样听写、`/ask` / `/rewrite` 选中文字提问与改写、`/app` 离线窗口布局、`/prefs` 按应用偏好、`show grid`（显示网格）九宫格定位，以及在工作流面板点击「录制示范」将手动点击转为可编辑工作流草稿。

## 3. 本地快捷指令、内置语音、全局按住说话、教学与工作流

**本地快捷指令**在本地模式或精确命令匹配下不请求外部模型：例如 `scroll down`、`a little more`（15 秒内续滚）、`new tab`、`find on page`、`next tab`、`mark 500,500` 等会直接在本地完成。打开 **本地文字定位**（OCR，需在 PATH 中安装 Tesseract；中文识别请安装简体中文语言包并设置 `SKYDIVE_OCR_LANG=eng+chi_sim`）后，显式带引号的标签指令（如 `circle "Save note"`）也可在本地定位并在移动指针后二次校验标签。

**内置中英语音与可选语音包：** **v0.6.7** 发行版安装包已直接内置 `134 MB` Apache-2.0 [Sherpa ONNX 中英流式 Zipformer 语音包](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)，断网即可使用（也支持通过 **导入离线归档** 验证并导入本地 `.tar.bz2`）。可按需选择麦克风输入设备并点 **开始检测** 检查 6 秒音量，再点 **开始测试** 读出提示短语查看本机转写（最多 12 秒，不上传音频也不执行指令）。另可在 **离线语音包** 中按需下载（支持断点续传）或导入 **高精度离线 · Qwen3-ASR 0.6B + VAD（838 MB · Apache-2.0）**（`auto`、`zh`、`en`、`hi`、`pl` 及拼音热词）或 **多语言离线 · Whisper Base + VAD（198 MB · MIT）**（`bn`、`hi`、`pl`、`pt`、`auto`），两者均采用基于 VAD 分段的离线解码（`streaming: false`）。只想打字可跳过语音设置。

- **语音预热：** 安装语音包后，**语音与操作选项 → 待命时预热本地语音** 会在后台预加载识别模型而不打开麦克风（可在此关闭，或启动时设置 `SKYDIVE_SPEECH_WARMUP=0`）。
- **本机离线语音播报（默认关闭）：** 在 **语音与操作选项** 开启后，会简短播报任务完成、中断和确认请求。外放模式下播报期间暂停收音；戴耳机时可开启 **耳机模式（允许开口打断播报）**，按 **Esc** 或点 **停止播报** 也可立即静音。
- **系统托盘、全局按住说话与自定义快捷键（默认关闭）：** 在 **托盘与启动选项** 开启 **关闭窗口时常驻系统托盘** 后，隐藏到托盘会立即停止当前任务、收音、抓屏、实时语音、离线播报和桌面桥接访问，重新唤出需再次授权共享画面（**唤出时自动开始听** 与 macOS / Windows **开机静默自启** 均需单独开启）。在 **语音与操作选项 → 语音触发方式** 可选 **面板内按住说话（PTT）**（按住面板麦克风按钮或 **空格键**），也可显式启用 **启用全局按住说话（不抢焦点）** 在任意应用内按住说话、松开提交（macOS / Linux X11 默认 `CommandOrControl+Shift+Space`，Windows 默认 `CommandOrControl+Alt+Space`；语音开关 `Alt+Space` / `Alt+Shift+Space`；紧急停止 `Alt+Shift+X`；控件编号 `CommandOrControl+Shift+G`）。禁止单键、仅 Shift 或系统/剪贴板保留键；按 **Esc**、锁屏、休眠或超时 60 秒自动取消（Wayland 会降级为面板内按住说话或点按切换）。若快捷键冲突，保存后请在设置中核对自动调整后的组合键。
- **逐步教学（`只标注，不操作`）：** 开启 **只标注，不操作** 并连接视觉模型后，覆盖层会逐项高亮下一步（**只读观察中 — 不会控制鼠标或键盘**），等待你操作并出现可见变化后自动推进（**请你操作 — 等待界面变化确认**），支持暂停后点 **继续引导**，切换共享区时自动停止。
- **参数化保存工作流：** 任务完成后点击 **存为工作流**（或 **工作流 → 保存最近任务**）预览语义步骤并用 `{{参数名}}` 替换可变字段，支持 **导入 JSON** 与 **导出全部** 迁移（保存或分享前请检查敏感信息）。重放时按语义重新定位控件、对同名控件提示消歧，即使开启 **Turbo** 遇到发送或高风险步骤仍强制确认。
- **实验性后台浏览器检索（默认关闭）：** 在设置中显式启用 **实验性后台浏览器检索**。每次检索前均弹出 **确认后台检索** 核对目标域名与查询词，在独立无登录临时浏览器中只读查询，不抢焦点、不改剪贴板、不复用个人登录态，遇验证码、登录墙、越域重定向、下载或 POST 写入立即安全停止，绝不回退前台。

若从 GitHub 下载可选多语言语音包或 Codex 组件较慢，启动前可设置 `SKYDIVE_GITHUB_MIRRORS=auto` 启用镜像测速或离线安装，详见[语音包与离线边界](/open-skydive/start/packaging/#optional-speech-pack)。

### 暂停、追问与继续 {#recovery}

1. 实时任务执行中，打断后问「刚才点了什么？」。应用只回答问题，任务保持暂停。
2. 在悬浮栏核对目标和待执行动作，选择 **继续**、**修改任务** 或 **停止**，也可以按语音提示回答。若提示上一步可能已部分生效，先检查屏幕再下达指令。
3. 选择继续时，应用会重新观察屏幕。请根据新画面确认下一步，尤其要检查目标是否符合最近一次改口。

**Windows 输入中断恢复**适用于实时会话以外的单次文字输入。在支持的空白输入框中批准输入时，勾选 **允许在本机核验本次输入，以便中断后继续**。接管后点 **继续执行**。已完整输入的文字不会重打。若只核对到完全一致的开头，请查看并批准补写剩余文字。若内容被修改或无法核验，请停止任务并自行检查。[支持的控件和限制（英文）](https://github.com/Valen-Team/open-skydive/blob/v0.6.7/docs/windows-input-verifier.md)。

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

- **无法控制窗口：** macOS 可通过首次引导的原生权限弹窗或应用内 **环境与权限自检**（支持按项重新授权）开启**辅助功能**与**录屏**；Windows 请使用普通权限目标窗口；Linux 完整桌面控制请使用 **X11**（`libX11`、`libXtst`），详见 [Linux X11、Wayland 与 AppImage](/open-skydive/start/packaging/#linux)。
- **连接失败或本机模型被拒绝：** 检查网络、密钥、额度与模型权限；本机 Ollama / LM Studio 模型必须通过内置蓝方块测试图校验，纯文本模型会被拒绝。
- **macOS 终端能运行 Codex，Open Skydive 却找不到：** 按 **⌘Q** 完全退出 Open Skydive，在能运行 `codex --version` 的终端执行 `open -a "Open Skydive" --env "PATH=$PATH" --env "SKYDIVE_CODEX_PATH=$(command -v codex)"`，再点击**刷新状态**。
- **Codex 账号不可用：** 确认 CLI 已登录（或使用 **使用 ChatGPT 账号 → 准备官方登录组件**）；需要时可在启动环境中设置 `SKYDIVE_CODEX_PATH`。若无法验证只读隔离，应用会阻止规划。
- **定位不准：** 用 **框选工作区** 缩小选区，同时保留目标附近的文字标签。
- **语音包下载失败：** 默认直连 GitHub；若下载慢，启动前设置 `SKYDIVE_GITHUB_MIRRORS=auto` 或见[语音包离线安装](/open-skydive/start/packaging/#optional-speech-pack)。
