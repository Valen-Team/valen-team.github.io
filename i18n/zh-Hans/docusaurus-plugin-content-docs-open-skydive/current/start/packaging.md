---
title: "安装包与系统权限"
description: "下载与校验 Open Skydive v0.3.0 三平台安装包，配置 macOS/Windows/Linux 桌面权限，安装离线语音包与从源码打包。"
---

# 安装包与系统权限（v0.3.0）

在 [v0.3.0 Release](https://github.com/Valen-Team/open-skydive/releases/tag/v0.3.0) 的 **Assets** 中下载对应平台安装包。安装包已内置 Electron、原生输入驱动和语音识别运行时；练习画布可全程离线运行，无需账号、麦克风或单独安装 Node.js。

| 平台 | 文件 | 安装与启动 |
| --- | --- | --- |
| Apple 芯片 Mac | `Open-Skydive-0.3.0-mac-arm64.dmg` 或 `.pkg` | 将 **Open Skydive** 拖入「应用程序」或运行 PKG 安装器。 |
| Windows x64 | `Open-Skydive-0.3.0-windows-x64.exe` | 安装到 `%LOCALAPPDATA%\Programs\Open Skydive`，从「开始菜单 → Open Skydive」启动。 |
| Debian / Ubuntu x64 | `open-skydive_0.3.0_amd64.deb` | 使用包管理器安装，从应用菜单或运行 `open-skydive` 启动。 |
| Linux x64 便携版 | `open-skydive-linux-x64.tar.gz` | 解压后以普通桌面用户身份运行 `./open-skydive`。 |

## 核对 SHA-256 校验和

打开安装包前，请同时下载同版本的 `.sha256` 文件核验完整性，若不一致立即停止：

- **macOS**：`shasum -a 256 -c Open-Skydive-0.3.0-mac-arm64.pkg.sha256`（或 `.dmg.sha256`）
- **Windows PowerShell**：对比 `Get-FileHash .\Open-Skydive-0.3.0-windows-x64.exe -Algorithm SHA256` 与 `.sha256` 文件首列
- **Linux**：`sha256sum -c open-skydive_0.3.0_amd64.deb.sha256`

Mac 版目前仅含临时签名，未经 Apple 公证；Windows 与 Linux 安装包未签名。如系统拦截下载，请保持系统安全防护开启。

## Linux 便携版

需 glibc x64 图形桌面环境及可用的 Chromium sandbox 支持：

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

## 系统权限与桌面功能

- **Linux 输入**：需要 X11、`libX11` 与 `libXtst`。Wayland 下请使用练习画布。
- **macOS 输入**：按需授予**辅助功能**（输入）、**录屏**（截屏）与**麦克风**（语音）权限。
- **Windows 输入**：已通过模拟输入自动化测试，真机安装与控制仍属实验阶段；建议先在测试文档开启「只标注，不操作」验证。
- **本地 OCR**：需要 PATH 上可用的 Tesseract 与英文语言包；中英混排请加装简体中文语言包并在启动前设置 `SKYDIVE_OCR_LANG=eng+chi_sim`。
- **远程模型**：通过应用内「设置 → 模型连接」或环境变量配置（见 [`.env.example`](https://github.com/Valen-Team/open-skydive/blob/main/.env.example)）。卸载前如需清理保存的连接，请先在应用内清除。

## 可选语音包

退出桌面控制后，点「设置 → 下载语音包」。安装器调用 `curl` 与支持 bzip2 的 `tar` 下载约 134 MB 的中英语音模型并在解压前核对 SHA-256。也可以直接运行内置脚本后重启应用：

| 系统 | 命令或入口 |
| --- | --- |
| macOS | `"/Applications/Open Skydive.app/Contents/Resources/install-voice.command"` |
| Windows | 「开始菜单 → Open Skydive → Install offline speech」或 `"%LOCALAPPDATA%\Programs\Open Skydive\install-voice.cmd"` |
| Debian 包 | `/opt/open-skydive/install-voice` |
| Linux 便携版 | 解压目录内运行 `./install-voice` |

如需离线安装，将与 [`desktop/speech.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/desktop/speech.mjs) 校验值一致的 `.tar.bz2` 路径作为首个参数传入即可。默认目录为 `~/.cache/open-skydive`，可通过 `SKYDIVE_ASR_DIR` 覆盖。

## 从源码构建各平台安装包

准备 Node.js 22.12+、保留可选依赖的 npm 以及对应平台的 [Electron 45.7.0 官方 ZIP](https://github.com/electron/electron/releases/tag/v45.7.0)（保持压缩状态置于仓库根目录）：

```sh
# Apple 芯片 macOS（需 codesign、pkgbuild、hdiutil）
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip --check
npm run package:installer -- darwin-arm64 electron-v45.7.0-darwin-arm64.zip

# Linux x64（.deb 与便携包）
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip --check
npm run package:installer -- linux-x64 electron-v45.7.0-linux-x64.zip
npx install-electron
npm run package:linux
```

Linux 交叉构建 Windows 安装包需 `unzip`、`makensis` 以及包含 `@koromix/koffi-win32-x64` 和 `sherpa-onnx-win-x64` 的 `SKYDIVE_NATIVE_MODULES` 目录。所有包均由 [`tools/stage-app.mjs`](https://github.com/Valen-Team/open-skydive/blob/main/tools/stage-app.mjs) 统一归档，自动排除 `.env`、配置文件、录屏、测试与语音模型。
