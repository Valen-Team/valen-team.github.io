---
slug: gguf-runtime-0.1.0
title: "GGUF runtime 0.1.0 — prebuilt llama-server for Linux CPU"
description: "A prebuilt Valen-patched llama-server for Linux x86-64 CPU that serves Valen GGUF models without a compiler."
date: 2026-10-26T07:18:32Z
tags: [gguf-runtime]
product: GGUF runtime
version: "0.1.0"
github: https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.1.0
---

## What's in the package

A prebuilt Valen-patched llama-server 0.1.0 for Linux x86-64 CPU, with native libraries, the exact patched source, base pins, patch hashes and MIT/Apache-2.0 notices. No model weights or compiler are required.

## Requirements

- Linux x86-64, Ubuntu 22.04+ / glibc 2.35+.
- A CPU with AVX2, FMA, F16C and BMI2.

## Validation

The final archive passed its SHA256 checks and served a cached 0.8B Q8_0 text request after extraction; repeated answers matched. This package serves text requests; video is disabled.

## Install

Download `valen-gguf-runtime-0.1.0-linux-x86_64.tar.gz` and `SHA256SUMS` from the [GitHub release](https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.1.0), and verify the checksums before extraction. The setup guide is [GGUF local service](/valen/docs/local/).
