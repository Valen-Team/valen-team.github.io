---
title: "安装包与系统权限"
description: "下载与校验内置 134 MB 离线语音包（另支持可选 838 MB Qwen3-ASR 0.6B 与 198 MB Whisper 包）的 Open Skydive v0.6.7 三平台安装包（含 Linux X11 与 Wayland 门户），通过一行终端命令、Homebrew 或空闲自动更新安装，了解 macOS 首次引导、桌面权限、可选语音包/Codex 组件与从源码打包。"
---

# 安装包与系统权限（v0.6.7）

在 [v0.6.7 Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.7) 的 **Assets** 下载对应平台安装包及 `.sha256` 校验文件。桌面安装包已内置 Electron、原生输入驱动、语音识别运行时与 `134 MB` Apache-2.0 中英离线语音包；启动后点 **一键体验**、**无需账号，试用真实桌面** 或 **进入练习画布** 即可直接试用，无需 API 密钥、麦克风或单独安装 Node.js。

| 系统 | 下载文件 | 安装与启动 |
| --- | --- | --- |
| Apple 芯片 Mac | [`Open-Skydive-0.6.7-mac-arm64.dmg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.dmg) 或 [`Open-Skydive-0.6.7-mac-arm64.pkg`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-mac-arm64.pkg) | Apple 芯片 Mac 的 DMG 和 PKG 均经 Developer ID 签名并通过 Apple 公证。详见[首次打开](#macos-first-launch)。 |
| Windows x64 | [`Open-Skydive-0.6.7-windows-x64.exe`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/Open-Skydive-0.6.7-windows-x64.exe) | 以当前用户运行，安装到 `%LOCALAPPDATA%\Programs\Open Skydive`，从「开始 → Open Skydive」启动。SignPath 证书审核中暂未签名，核对 SHA-256 后若 SmartScreen 提示请点**「更多信息 → 仍要运行」**。 |
| Debian / Ubuntu x64 | [`open-skydive_0.6.7_amd64.deb`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive_0.6.7_amd64.deb) | 用包管理器打开或执行 `sudo apt install ./open-skydive_0.6.7_amd64.deb`，从应用菜单或运行 `open-skydive` 启动。 |
| Linux x64 便携版 | [`open-skydive-linux-x64.tar.gz`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/open-skydive-linux-x64.tar.gz) | 见下方[便携版 Linux](#portable-linux)，解压后以普通桌面用户运行。 |

## 校验 SHA-256

打开安装包前请用同一 Release 的 `.sha256` 文件或 [`SHA256SUMS.txt`](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt) 校验，摘要不一致时请停止运行：

- **macOS：** `shasum -a 256 -c Open-Skydive-0.6.7-mac-arm64.dmg.sha256`（PKG 用 `.pkg.sha256`）
- **Windows PowerShell：** 对比 `(Get-FileHash .\Open-Skydive-0.6.7-windows-x64.exe -Algorithm SHA256).Hash` 与 `Get-Content .\Open-Skydive-0.6.7-windows-x64.exe.sha256` 首列
- **Linux：** `sha256sum -c open-skydive_0.6.7_amd64.deb.sha256`

## 一行命令安装、Homebrew 与应用内更新 {#one-line-install}

也可以直接从终端安装，安装脚本会在落盘前校验 Release 清单与 SHA-256 摘要：

- **macOS 或 Linux：** `curl -fsSL https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.sh | sh`（Debian / Ubuntu 可追加 `-s -- --deb` 改装 `.deb` 系统包，默认安装至 `~/.local/opt/open-skydive`）。
- **macOS Homebrew：** `brew tap valen-team/skydive https://github.com/Valen-Team/open-skydive && brew install --cask valen-team/skydive/open-skydive` 安装版本以 [Homebrew 配方](https://github.com/Valen-Team/open-skydive/blob/main/Casks/open-skydive.rb)为准。
- **Windows PowerShell：** `irm https://raw.githubusercontent.com/Valen-Team/open-skydive/main/scripts/install.ps1 | iex`
- **应用内更新（v0.6.6+）：** 点击 **设置 → 检查更新** 可手动检查。自 v0.6.6 起，已安装的 Apple 芯片 Mac、Windows x64 与 Linux x64 版本默认会在空闲时自动检查 GitHub Releases（保留已保存的开关偏好）。发现新版本时，可选择 **更新并重启**、推迟 24 小时（**稍后**）或 **跳过本版**。Mac 版会校验 Developer ID、应用标识与版本号后再应用；Ubuntu `/opt/open-skydive` DEB 升级会对照官方清单校验并通过系统授权执行 APT 升级。只读目录或直接从 DMG 启动的应用会跳转至 Release 下载页。从 v0.6.5 升级时，Mac / Ubuntu DEB 请手动安装 v0.6.6，Windows 在 v0.6.5 中选 **检查更新 → 查看新版本** 下载运行。

## 代码签名策略（Code signing policy） {#code-signing-policy}

**Windows x64 的 EXE 尚未签名**，SignPath 证书仍在等待签发。系统可能提示风险或阻止安装。打开前请核对 [SHA256SUMS.txt](https://github.com/Valen-Team/open-skydive/releases/download/v0.6.7/SHA256SUMS.txt)。校验和只能验证文件完整性，无法验证发布者身份。

Windows 免费代码签名由 [SignPath.io](https://about.signpath.io/) 提供，证书由 [SignPath Foundation](https://signpath.org/) 签发（Free code signing provided by SignPath.io, certificate by SignPath Foundation）。Windows 发行安装包直接通过公开仓库的 [GitHub Actions](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) 构建，不使用开发者本机离线构建产物。

- **提交与代码审查（Committers and reviewers）：** [Valen Team 维护成员](https://github.com/orgs/Valen-Team/people)（[`Liuziyu77`](https://github.com/Liuziyu77)、[`SYuan03`](https://github.com/SYuan03)、[`yuhangzang`](https://github.com/yuhangzang)）
- **发版签名审批（Approvers）：** [`yuhangzang`](https://github.com/yuhangzang)
- **隐私策略（Privacy policy）：** 详见[隐私策略](/open-skydive/start/models-and-privacy/#privacy-policy)。除非由用户或安装/运行该程序的人员明确请求，本程序不会向任何其他网络系统传输信息。

## macOS 首次打开 {#macos-first-launch}

打开 DMG，把 **Open Skydive** 拖入「应用程序」，或直接运行已签名的 PKG。安装后从「应用程序」启动。若 macOS 拦截应用，请先核对下载来源和校验和。

控制桌面需要**辅助功能**权限，截图需要**录屏**权限，使用语音输入时再授予**麦克风**权限。也可以免授权[在线体验练习画布](pathname:///open-skydive/demo/)。

## 便携版 Linux {#portable-linux}

需要 glibc x64 桌面、Electron 系统库和正常的 Chromium 沙盒支持。在仅含压缩包和校验文件的目录中执行：

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

请保持解压目录完整。若发行版限制了用户命名空间沙盒，在 Debian / Ubuntu 上建议直接安装 `.deb` 包（会自动配置 Chromium 沙盒辅助程序）。

## 安装包检查与系统权限

[安装包 CI 工作流](https://github.com/Valen-Team/open-skydive/blob/main/.github/workflows/installers.yml) 会校验包哈希、验证 macOS DMG 与 PKG 启动、测试 Windows EXE 安装与卸载、在启用 Chromium 沙盒的 Ubuntu 上检查 DEB，并在隔离 X11 会话中运行便携版 Linux。

<a id="linux"></a>

- **Linux X11 与 Wayland：** **X11**（需 `libX11` 与 `libXtst`）是完整桌面控制的已验证路径。**Wayland** 通过 XDG Desktop Portal 工作（需安装桌面对应的门户后端、Python 3 和 PyGObject；直接采集 PipeWire 流还需安装 GStreamer 与 PipeWire 插件）：默认仅申请 ScreenCast 权限用于屏幕标注；指针控制还需经过验证的全局急停快捷键与 RemoteDesktop 指针权限，键盘注入和光标归位均已禁用；设置 `SKYDIVE_WAYLAND_PORTAL=0` 可关闭门户（不会回退到 XWayland）。
- **macOS 权限：** v0.6.3 新增 macOS 首次启动引导，支持直接弹出原生权限申请、变更后自动刷新辅助功能状态及按项重新授权。桌面控制/本地控件读取需授 **辅助功能**，截屏需授 **录屏**，使用语音时再授 **麦克风**（可在应用内的 **环境与权限自检** 中查看状态；锁屏状态下自动阻止桌面截屏）。
- **Windows 权限与改进：** v0.5.0–v0.6.3 持续加固高分屏与多屏截屏（目标窗口跨屏移出共享范围或无法确定目标显示器时安全停止）、虚拟桌面 `SendInput` 指针移动/拖拽与光标借还归位、UIPI 下的人工接管保持、窗口焦点恢复、子进程环境变量处理与只读 Windows UIA 控件采集（物理 Windows 真机验证待实测）；请使用普通权限目标窗口，首次尝试建议先在测试文档上开启 **只标注，不操作**。v0.6.4 改进了高缩放比例下审批面板的焦点处理。部分 Windows 控件还支持在本机[核对中断的文字输入](/open-skydive/start/quickstart/#recovery)。
- **本地 OCR：** 需在 PATH 中安装 Tesseract 与英文语言包；中英双语识别请同时安装简体中文语言包并在启动前设置 `SKYDIVE_OCR_LANG=eng+chi_sim`。
- **远程与本机模型：** 在欢迎页选择 **连接真实桌面**，通过四意图卡片配置 **使用 ChatGPT 账号**、**使用 API Key**（OpenAI / DeepSeek / Gemini 4 / Claude / OpenRouter / NVIDIA NIM）、**连接已有本机服务**（Ollama / LM Studio 自动发现）或 **自定义端点**（支持 Responses 和 Chat Completions），并在共享屏幕前测试连接。卸载前如需清理已保存密钥，请在应用内先清除连接（Windows 卸载程序保留用户数据与已下载语音包）。

## 语音包与离线边界 {#optional-speech-pack}

- **内置中英流式语音包（`134 MB`，Apache-2.0）：** `sherpa-onnx-x-asr-160ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05`（固定 SHA-256 `8a6fca056e1a342546edd78be4d50274e2c01898e7b8ae8fc336f6410319c399`）。自 **v0.6.3** 起，发行版安装包默认内置推理所需的最小模型文件与 Apache-2.0 声明，断网即可开箱使用中英文离线语音；也可在设置中点 **导入离线归档** 校验并导入本地 `.tar.bz2`。
- **可选多语言语音包（`198 MB`，MIT）：** `sherpa-onnx-whisper-base`（固定 SHA-256 `911b2083efd7c0dca2ac3b358b75222660dc09fb716d64fbfc417ba6c99ff3de`）配合 `silero_vad.onnx`（`644 KB`，MIT，固定 SHA-256 `9e2449e1087496d8d4caba907f23e0bd3f78d91fa552479bb9c23ac09cbb1fd6`），新增孟加拉语（`বাংলা`）、印地语（`हिन्दी`）、波兰语（`pl`）、葡萄牙语（`pt`）听写及多语自动识别。为控制安装包体积未默认内置，支持按需下载或离线导入（离线导入需将 `silero_vad.onnx` 放在 `.tar.bz2` 同目录，或用 `tools/voice-install.mjs --pack multilingual --offline-only --archive <tar.bz2> --vad <silero_vad.onnx> --target <dir>` 安装）。
- **可选高精度 Qwen3-ASR 0.6B 语音包（v0.6.5，`838 MB`，Apache-2.0）：** `sherpa-onnx-qwen3-asr-0.6B-int8-2026-03-25`（固定 SHA-256 `393f8a14e2f5fb96746aaab342997a40641001fbd5bf9592a080a8329178ee96`）配合 `silero_vad.onnx`，支持 `auto`、中文、英文、印地语与波兰语，内置 Silero VAD 预录缓冲与确定性拼音热词，支持按需下载或离线导入（`--pack qwen3`），可用 `SKYDIVE_QWEN3_VOICE_URL` 指定镜像地址。
- **可选官方 Codex CLI 组件（单独下载）：** 点击 **使用 ChatGPT 账号 → 准备官方登录组件** 时，按需下载固定版本的官方 `openai/codex` 发行包（`rust-v0.179.0`，约 `114–196 MiB`）并校验 SHA-256 后写入应用私有目录，绝不修改系统 `PATH` 或 `~/.codex`；支持 **离线导入组件包** 与 `SKYDIVE_CODEX_DOWNLOAD_URL`，绝不在后台自动下载。

下载默认直连 GitHub 并在解压前校验固定 SHA-256；Linux 需要 `tar` 和 `bzip2`，Windows 优先使用系统 `tar.exe`。如果 GitHub 下载较慢，可在启动前设置以下环境变量（源码版也读取 `.env`）：

- `SKYDIVE_GITHUB_MIRRORS=auto`：开始下载时并行测速 GitHub 与[内置第三方镜像](https://github.com/Valen-Team/open-skydive/blob/main/tools/voice-download.mjs)（镜像会看到你的 IP 与公开模型 URL）。GitHub 达到 1 MiB/s 以上优先直连，否则先选最快镜像，失败或校验不通过时自动回退下一个源。
- `SKYDIVE_GITHUB_MIRRORS=https://mirror-one.example/,https://mirror-two.example/`：指定自定义的受信任 HTTPS 镜像前缀（逗号分隔）。
- `SKYDIVE_VOICE_URL=https://...`：指定 `134 MB` 中英语音包的单个 HTTPS 归档地址，优先级最高（`SKYDIVE_MULTILINGUAL_VOICE_URL` 对应 `198 MB` 多语言语音包，`SKYDIVE_QWEN3_VOICE_URL` 对应 `838 MB` Qwen3-ASR 0.6B 语音包）。

也可在同一用户下运行内置脚本并重启应用：

| 系统 | 命令或快捷方式 |
| --- | --- |
| macOS | 在终端执行 `"/Applications/Open Skydive.app/Contents/Resources/install-voice.command"` |
| Windows | **开始 → Open Skydive → Install offline speech** 或执行 `"%LOCALAPPDATA%\Programs\Open Skydive\install-voice.cmd"` |
| Debian 包 | `/opt/open-skydive/install-voice` |
| 便携版 Linux | 解压目录内执行 `./install-voice` |

完全离线安装时，可将与 [`desktop/speech.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech.mjs) 校验和一致的原版 `.tar.bz2` 路径作为第一个参数传给上述脚本。默认存放目录为 `~/.cache/open-skydive`，可用 `SKYDIVE_ASR_DIR` 覆盖。

## 从源码打包 {#build-from-source}

准备干净的源码检出、Node.js 22.12+、启用可选依赖的 npm，并将对应平台的[官方 Electron 45.7.0 ZIP](https://github.com/electron/electron/releases/tag/v45.7.0) 保持压缩状态放在仓库根目录（先执行 `npm ci && npm test`）。

[打包脚本](https://github.com/Valen-Team/open-skydive/blob/main/tools/build-installers.mjs) 会校验宿主工具、应用文件、原生依赖版本和固定 Electron ZIP 哈希；在 ZIP 参数后加 `--check` 可只做检查不打包。自 **v0.6.3** 起，可向 `tools/build-installers.mjs` 或 `tools/package-desktop.mjs` 传入 `--with-voice <归档或目录>`，将校验通过的 `134 MB` 中英语音包一并打入安装包或便携版 / AppImage。产物与 `.sha256` 写入 `out/`。

### Apple 芯片 Mac

需要 `ditto`、`plutil`、`codesign` 和 `pkgbuild`（设置 `SKYDIVE_SKIP_DMG=1` 可跳过 DMG）：

```sh
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip --check
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip
```

本地默认构建的应用使用临时签名。需要分发时，按[开发者签名与公证指南](https://github.com/Valen-Team/open-skydive/blob/v0.6.7/docs/packaging.md#developer-id-signing-and-notarization)准备证书和钥匙串配置，依次运行 `npm run package:mac:signed` 和 `npm run notarize:mac`。

### 在 Linux 上交叉构建 Windows x64

需要 `unzip` 和 NSIS（`makensis`）：

```sh
win_build=$(mktemp -d)
cp package.json package-lock.json "$win_build/"
npm ci --prefix "$win_build" --ignore-scripts --include=optional --os=win32 --cpu=x64
SKYDIVE_NATIVE_MODULES="$win_build/node_modules" npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip --check
SKYDIVE_NATIVE_MODULES="$win_build/node_modules" npm run package:installer -- win32-x64 electron-v45.7.0-win32-x64.zip
```

### Linux x64

`.deb` 需要 `unzip` 和 `dpkg-deb`；便携版需要 GNU tar 与 gzip：

```sh
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip --check
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip
npx install-electron
npm run package:linux
(cd out && sha256sum -c open-skydive-linux-x64.tar.gz.sha256)
```

如需构建源码版可选的 Linux x64 **AppImage**，将 `appimagetool` 加入 `PATH`（或设置 `APPIMAGETOOL`），安装依赖后执行 `npm run package:linux -- --appimage`（全新 Linux 主机上的 AppImage 启动与 GNOME/KDE Wayland 会话仍待真机验证）。

四种包统一使用 [`tools/stage-app.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/stage-app.mjs) 清单，自动排除 `.env`、开发适配器、测试配置、录像、测试脚本和未内置语音模型。随包附带 [Apache 2.0](https://github.com/Valen-Team/open-skydive/blob/main/tools/licenses/Apache-2.0.txt)、[ONNX Runtime 许可声明](https://github.com/Valen-Team/open-skydive/blob/main/docs/licenses/onnxruntime.txt) 与 [X-ASR 语音声明](https://github.com/Valen-Team/open-skydive/blob/main/docs/licenses/x-asr-notice.txt)。
