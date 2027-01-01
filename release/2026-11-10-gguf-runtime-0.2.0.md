---
slug: gguf-runtime-0.2.0
title: "GGUF runtime 0.2.0 — Valen-Decision-1.5 with images and bounding boxes"
description: "GGUF runtime 0.2.0 serves Valen-Decision-1.5 on Linux x86-64 CPU, with text and image input and bbox questions, and still loads the Valen-Decision-1.0 GGUFs."
date: 2026-11-10T13:22:19Z
tags: [gguf-runtime]
product: GGUF runtime
version: "0.2.0"
github: https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.2.0
---

## Highlights

- Serves Valen-Decision-1.5: block attention, noul-rubric folding, text and image input, and `bbox` questions on image requests through `/v1/systemone` and `/v1/decisions`.
- Valen-Decision-1.0 GGUF files released for runtime 0.1.0 load and serve with this runtime too.
- Valen-Decision-1.5 GGUF files (F32, Q8_0 and the vision file) are in the `Valen-Team/Valen-Decision-1.5-<size>-GGUF` repositories on Hugging Face, for example [Valen-Decision-1.5-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-GGUF).

## What's in the package

A prebuilt Valen-patched llama-server 0.2.0 for Linux x86-64 CPU (Ubuntu 22.04+ / glibc 2.35+, AVX2/FMA/F16C/BMI2), with native libraries, the exact patched source, base pins, patch hashes and MIT/Apache-2.0 notices. Model weights are downloaded separately; no compiler is required.

The source change from 0.1.0 to 0.2.0 is `source/valen-decision-1.5-runtime.patch` in the archive (17 files, SHA256 `857d670488e0c796b4346b893353cc0d7a5b588cf0d5393c88d58d939f843bb8`); `source/llama-source.tar.gz` is the complete patched tree.

## Accuracy

Measured on Valen-Decision-1.5-0.8B, Linux x86-64 CPU, against the native model:

| Format | Request | Difference |
| --- | --- | --- |
| F32 | text and image | probabilities within 0.00005, boxes within 0.005 |
| Q8_0 | text | probabilities within 0.021 |

`validation.json` in the archive lists every request. After extraction, the final archive passed its SHA256 checks and served a Valen-Decision-1.5-0.8B Q8_0 text request (repeated answers matched), a bbox request on an image, and a Valen-0.8B Q8_0 text request; `extracted-validation.json` records the answers.

## Install

Download `valen-gguf-runtime-0.2.0-linux-x86_64.tar.gz` and `SHA256SUMS` from the [GitHub release](https://github.com/Valen-Team/Valen/releases/tag/gguf-runtime-v0.2.0), and verify the checksums before extraction. The setup guide is [GGUF local service](/valen/docs/local/).
