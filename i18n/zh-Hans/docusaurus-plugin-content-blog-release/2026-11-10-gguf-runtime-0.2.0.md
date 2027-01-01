---
slug: gguf-runtime-0.2.0
title: "GGUF runtime 0.2.0 — 支持 Valen-Decision-1.5、图片与画框"
description: "GGUF runtime 0.2.0 在 Linux x86-64 CPU 上运行 Valen-Decision-1.5，支持文本和图片输入以及 bbox 问题，并继续兼容 Valen-Decision-1.0 的 GGUF。"
date: 2026-11-10T13:22:19Z
tags: [gguf-runtime]
product: GGUF runtime
version: "0.2.0"
github: https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.2.0
---

## 亮点

- 支持 Valen-Decision-1.5：块注意力、noul rubric 折叠、文本和图片输入，并通过 `/v1/systemone` 和 `/v1/decisions` 在图片请求上回答 `bbox` 问题。
- 为 runtime 0.1.0 发布的 Valen-Decision-1.0 GGUF 文件同样可以用本版本加载和运行。
- Valen-Decision-1.5 的 GGUF 文件（F32、Q8_0 和视觉文件）位于 Hugging Face 的 `Valen-Team/Valen-Decision-1.5-<size>-GGUF` 仓库，例如 [Valen-Decision-1.5-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-GGUF)。

## 软件包内容

预构建的 Valen 修改版 llama-server 0.2.0，适用于 Linux x86-64 CPU（Ubuntu 22.04+ / glibc 2.35+，AVX2/FMA/F16C/BMI2），包含原生库、完整的修改后源码、基线版本锁定、补丁哈希以及 MIT/Apache-2.0 声明。模型权重需单独下载，不需要编译器。

从 0.1.0 到 0.2.0 的源码改动是压缩包中的 `source/valen-decision-1.5-runtime.patch`（17 个文件，SHA256 `857d670488e0c796b4346b893353cc0d7a5b588cf0d5393c88d58d939f843bb8`）；`source/llama-source.tar.gz` 是完整的修改后源码树。

## 精度

在 Linux x86-64 CPU 上，以 Valen-Decision-1.5-0.8B 与原生模型对比：

| 格式 | 请求 | 差异 |
| --- | --- | --- |
| F32 | 文本和图片 | 概率差在 0.00005 以内，框坐标差在 0.005 以内 |
| Q8_0 | 文本 | 概率差在 0.021 以内 |

压缩包中的 `validation.json` 列出全部请求。最终压缩包解压后通过 SHA256 校验，并完成了 Valen-Decision-1.5-0.8B Q8_0 文本请求（重复请求的回答一致）、一次图片上的 bbox 请求和 Valen-0.8B Q8_0 文本请求；`extracted-validation.json` 记录了这些回答。

## 安装

从 [GitHub release](https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.2.0) 下载 `valen-gguf-runtime-0.2.0-linux-x86_64.tar.gz` 和 `SHA256SUMS`，解压前先核对校验和。部署说明见 [GGUF 本地服务](/zh-Hans/valen/docs/local/)。
