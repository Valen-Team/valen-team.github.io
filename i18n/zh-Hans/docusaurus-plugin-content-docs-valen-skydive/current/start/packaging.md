---
title: 安装与系统权限
description: 按平台选择安装包，核对文件，允许 Valen Skydive 查看和操作桌面。桌面版自带运行环境和中英文语音包。
mdx:
  format: mdx
---

# 安装与系统权限

<ValenSkydiveDownloads />

**Windows 安装包尚未签名**，打开前请[核对校验和](#code-signing-policy)。Mac 安装包已签名并通过 Apple 公证。

装好后，跟着[快速上手](quickstart.md)连接模型并完成第一次任务。

## macOS 首次打开 {#macos-first-launch}

打开 DMG，把 Valen Skydive 拖入「应用程序」，或运行 PKG。从「应用程序」启动。在「系统设置 → 隐私与安全性」中允许屏幕录制与辅助功能，按系统提示重启应用。

**更新后权限已开却仍不可用？** 在向导中点对应权限下的「重置并重新授权」，完成授权后点「重新检查」。

## Windows

运行 EXE 安装到当前用户目录。若助手能看到目标却无法操作，请确认目标窗口以普通用户权限运行。

## Linux {#linux}

- **X11** 支持鼠标和键盘操作，需要 `libX11` 和 `libXtst`。
- **Wayland** 通过 XDG Desktop Portal 共享画面，默认只标注。控制指针需要授权并验证全局停止快捷键。键盘输入请切换到 X11。

### 便携版 Linux {#portable-linux}

需要 glibc x64 桌面、Electron 系统库和正常的 Chromium 沙盒支持。在仅含压缩包和校验文件的目录中执行：

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

请保持解压目录完整。若发行版限制了用户命名空间沙盒，在 Debian / Ubuntu 上建议直接安装 `.deb` 包（会自动配置 Chromium 沙盒辅助程序）。

## 校验 SHA-256

打开安装包前请用同一 Release 的 `.sha256` 文件或 [`SHA256SUMS.txt`](https://github.com/Valen-Team/valen-skydive/releases/latest/download/SHA256SUMS.txt) 校验，摘要不一致时请停止运行：

- **macOS：** `shasum -a 256 -c Open-Skydive-<版本>-mac-arm64.dmg.sha256`（PKG 用 `.pkg.sha256`）
- **Windows PowerShell：** 对比 `(Get-FileHash .\Open-Skydive-<版本>-windows-x64.exe -Algorithm SHA256).Hash` 与 `Get-Content .\Open-Skydive-<版本>-windows-x64.exe.sha256` 首列
- **Linux：** `sha256sum -c open-skydive_<版本>_amd64.deb.sha256`

## 终端安装与更新 {#one-line-install}

也可以直接从终端安装，安装脚本会在落盘前校验 Release 清单与 SHA-256 摘要：

- **macOS 或 Linux：** `curl -fsSL https://raw.githubusercontent.com/Valen-Team/valen-skydive/main/scripts/install.sh | sh`（Debian / Ubuntu 可追加 `-s -- --deb` 改装 `.deb` 系统包，默认安装至 `~/.local/opt/open-skydive`）。
- **macOS Homebrew：** `brew tap valen-team/skydive https://github.com/Valen-Team/valen-skydive && brew install --cask valen-team/skydive/valen-skydive` 安装版本以 [Homebrew 配方](https://github.com/Valen-Team/valen-skydive/blob/main/Casks/valen-skydive.rb)为准。
- **Windows PowerShell：** `irm https://raw.githubusercontent.com/Valen-Team/valen-skydive/main/scripts/install.ps1 | iex`

安装版默认在空闲时自动检查更新，已有偏好会保留。手动检查请点「设置 → 检查更新」。也可退出应用，保留用户数据目录，安装对应平台的新版本。升级后确认权限档位再开始任务。

## 代码签名策略 {#code-signing-policy}

**Windows x64 的 EXE 尚未签名**，SignPath 证书仍在等待签发。系统可能提示风险或阻止安装。打开前请核对 [SHA256SUMS.txt](https://github.com/Valen-Team/valen-skydive/releases/latest/download/SHA256SUMS.txt)。校验和只能验证文件完整性，无法验证发布者身份。

Windows 免费代码签名由 [SignPath.io](https://about.signpath.io/) 提供，证书由 [SignPath Foundation](https://signpath.org/) 签发（Free code signing provided by SignPath.io, certificate by SignPath Foundation）。Windows 发行安装包直接通过公开仓库的 [GitHub Actions](https://github.com/Valen-Team/valen-skydive/blob/main/.github/workflows/installers.yml) 构建，不使用开发者本机离线构建产物。

- **提交与代码审查（Committers and reviewers）：** [Valen Team 维护成员](https://github.com/orgs/Valen-Team/people)（[`Liuziyu77`](https://github.com/Liuziyu77)、[`SYuan03`](https://github.com/SYuan03)、[`yuhangzang`](https://github.com/yuhangzang)）
- **发版签名审批（Approvers）：** [`yuhangzang`](https://github.com/yuhangzang)
- **隐私策略（Privacy policy）：** 详见[隐私策略](models-and-privacy.md#privacy-policy)。除非由用户或安装/运行该程序的人员明确请求，本程序不会向任何其他网络系统传输信息。

## 语音包 {#optional-speech-pack}

打字可以跳过语音设置。需要其他语种时，在设置里选择并下载语音包。离线安装见[语音包与镜像](https://github.com/Valen-Team/valen-skydive/blob/main/docs/packaging.md#optional-speech-pack)。

## 从源码打包 {#build-from-source}

[构建与签名指南](https://github.com/Valen-Team/valen-skydive/blob/main/docs/packaging.md#build-from-source) · [测试方法](https://valen-team.github.io/zh-Hans/valen-skydive/reference/testing/)
