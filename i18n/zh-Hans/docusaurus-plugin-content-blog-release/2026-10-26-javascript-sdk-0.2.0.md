---
slug: javascript-sdk-0.2.0
title: "JavaScript SDK 0.2.0 — 首个稳定版，发布到 npm"
description: "Valen HTTP 与模块化 ONNX JavaScript / TypeScript SDK 的首个稳定版，以 @valen-team/sdk 发布到 npm。"
date: 2026-10-26T09:03:15Z
tags: [javascript-sdk]
product: JavaScript SDK
version: "0.2.0"
github: https://github.com/Valen-Team/valen-sdk-js/releases/tag/npm-v0.2.0
registry: https://www.npmjs.com/package/@valen-team/sdk/v/0.2.0
---

## 亮点

- 通过 HTTP 发送 Decisions 和 SystemOne 请求，并可用模块化 ONNX 模型包在本地推理。
- 本地模型文件完整性校验与离线缓存；文本、图片和视频预处理。
- 0.2.0 开发版 API 转为稳定版，请求与响应结构不变。

## 包名

原定的 `@valen` scope 不可用，npm 包名为 `@valen-team/sdk`。GitHub 上的 [`v0.2.0` release](https://github.com/Valen-Team/valen-sdk-js/releases/tag/v0.2.0) 保持不变；`npm-v0.2.0` tag 记录 scope 的变更，推理源码和依赖版本不变。依赖名和导入请使用 `@valen-team/sdk`：

```js
import { Valen } from '@valen-team/sdk';
```

## 兼容性

- Node.js 20+；Node 后端使用 ONNX Runtime 1.30.0。
- 浏览器推理使用明确固定版本的开发版 WebGPU 运行时。
- ONNX `format_version=2`，`contract_version=valen-decisions-1`。GGUF 模型通过 HTTP 接入，不使用 `Valen.local`。

## 验证

以新包名通过 12 项契约测试、TypeScript 检查和打包后的自导入测试，并在 Linux CPU 上完成 0.8B ONNX FP32 文本推理，概率与 Python SDK 完全一致。npm 上的 SRI 和 SHA1 与审核过的 tarball 一致。

## 安装

```bash
npm install @valen-team/sdk@0.2.0
```
