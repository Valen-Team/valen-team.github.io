---
slug: gguf-runtime-0.1.0
title: "GGUF runtime 0.1.0 — 适用于 Linux CPU 的预构建 llama-server"
description: "预构建的 Valen 修改版 llama-server，适用于 Linux x86-64 CPU，无需编译器即可运行 Valen GGUF 模型。"
date: 2026-10-26T07:18:32Z
tags: [gguf-runtime]
product: GGUF runtime
version: "0.1.0"
github: https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.1.0
---

## 软件包内容

预构建的 Valen 修改版 llama-server 0.1.0，适用于 Linux x86-64 CPU，包含原生库、完整的修改后源码、基线版本锁定、补丁哈希以及 MIT/Apache-2.0 声明。不包含模型权重，也不需要编译器。

## 运行要求

- Linux x86-64，Ubuntu 22.04+ / glibc 2.35+。
- CPU 支持 AVX2、FMA、F16C 和 BMI2。

## 验证

最终压缩包解压后通过 SHA256 校验，并完成一次缓存的 0.8B Q8_0 文本请求，重复请求的回答一致。该软件包处理文本请求，视频输入已关闭。

## 安装

从 [GitHub release](https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.1.0) 下载 `valen-gguf-runtime-0.1.0-linux-x86_64.tar.gz` 和 `SHA256SUMS`，解压前先核对校验和。部署说明见 [GGUF 本地服务](/zh-Hans/valen/docs/local/)。
