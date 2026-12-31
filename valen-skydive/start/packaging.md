---
title: Install and grant permissions
description: Pick the right package, check the download and grant desktop access. Desktop installers include the runtime and Mandarin and English speech pack.
mdx:
  format: mdx
---

# Install and grant permissions

<ValenSkydiveDownloads />

**The Windows installer is unsigned.** [Check the digest](#code-signing-policy) before opening it. The Mac installers are signed and Apple notarized.

Once installed, [connect a model and try your first task](quickstart.md).

## macOS first launch {#macos-first-launch}

Open the DMG and drag Valen Skydive to Applications, or run the PKG. Launch from Applications. In **System Settings → Privacy & Security**, grant Screen Recording and Accessibility. Restart the app if prompted.

**Permission still unavailable after an update?** Use **Reset & re-authorize** under the affected permission in the wizard, grant access and recheck.

## Windows

Run the EXE to install for the current user. If the assistant can see a window but cannot interact with it, check that the target app runs without administrator privileges.

## Linux {#linux}

- **X11** supports pointer and keyboard control with `libX11` and `libXtst`.
- **Wayland** uses XDG Desktop Portal for screen sharing and starts with annotations only. Pointer control requires permission and a verified global stop shortcut. Switch to X11 for keyboard input.

### Portable Linux {#portable-linux}

Requires a glibc x64 desktop with Electron system libraries and working Chromium sandbox support. In a fresh directory containing both downloads:

```sh
sha256sum -c open-skydive-linux-x64.tar.gz.sha256
tar -xzf open-skydive-linux-x64.tar.gz
cd open-skydive-linux-x64
./open-skydive
```

Keep the extracted files together. If your distribution restricts user-namespace sandboxing, install the `.deb` package on Debian/Ubuntu, which configures Chromium's sandbox helper.

## Verify SHA-256 checksums

Fetch the matching `.sha256` file (or [`SHA256SUMS.txt`](https://github.com/Valen-Team/valen-skydive/releases/latest/download/SHA256SUMS.txt)) from the same release and stop if the digest differs:

- **macOS:** `shasum -a 256 -c Open-Skydive-<version>-mac-arm64.dmg.sha256` (or `.pkg.sha256`)
- **Windows PowerShell:** compare `(Get-FileHash .\Open-Skydive-<version>-windows-x64.exe -Algorithm SHA256).Hash` with the first field of `Get-Content .\Open-Skydive-<version>-windows-x64.exe.sha256`
- **Linux:** `sha256sum -c open-skydive_<version>_amd64.deb.sha256`

## Terminal installation and updates {#one-line-install}

You can also install from the terminal. Both scripts verify the release manifest and SHA-256 digest before installing:

- **macOS or Linux:** `curl -fsSL https://raw.githubusercontent.com/Valen-Team/valen-skydive/main/scripts/install.sh | sh` (pass `-s -- --deb` on Debian or Ubuntu to install the `.deb` package instead of `~/.local/opt/open-skydive`).
- **macOS Homebrew:** `brew tap valen-team/skydive https://github.com/Valen-Team/valen-skydive && brew install --cask valen-team/skydive/valen-skydive` Homebrew installs the version in the [cask](https://github.com/Valen-Team/valen-skydive/blob/main/Casks/valen-skydive.rb).
- **Windows PowerShell:** `irm https://raw.githubusercontent.com/Valen-Team/valen-skydive/main/scripts/install.ps1 | iex`

Installed builds check for updates when idle by default and keep existing preferences. For a manual check, choose **Settings → Check for updates**. To update manually, quit the app, keep its user data and install the new package for your platform. Check the current mode before your next task.

## Code signing policy {#code-signing-policy}

The **Windows x64 EXE is unsigned** while the SignPath certificate is pending. Windows may warn or block installation. Check [SHA256SUMS.txt](https://github.com/Valen-Team/valen-skydive/releases/latest/download/SHA256SUMS.txt) before opening it. The digest verifies file integrity only. It cannot identify the publisher.

Free code signing on Windows provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Windows release installers are built directly from the public repository via [GitHub Actions](https://github.com/Valen-Team/valen-skydive/blob/main/.github/workflows/installers.yml) without local developer builds.

- **Committers and reviewers:** [Valen Team maintainers](https://github.com/orgs/Valen-Team/people) ([`Liuziyu77`](https://github.com/Liuziyu77), [`SYuan03`](https://github.com/SYuan03), [`yuhangzang`](https://github.com/yuhangzang))
- **Approvers:** [`yuhangzang`](https://github.com/yuhangzang)
- **Privacy policy:** See [Privacy policy](models-and-privacy.md#privacy-policy). This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

## Speech packs {#optional-speech-pack}

Skip speech setup if you prefer typing. Choose and download another speech pack in Settings for more languages. For offline installation, see [Speech packs and mirrors](https://github.com/Valen-Team/valen-skydive/blob/main/docs/packaging.md#optional-speech-pack).

## Build from source {#build-from-source}

[Build and sign installers](https://github.com/Valen-Team/valen-skydive/blob/main/docs/packaging.md#build-from-source) · [Test a build](../reference/testing.md)
