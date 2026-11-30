---
slug: javascript-sdk-0.4.0
title: "JavaScript SDK 0.4.0 — Valen-Decision-1.5 模型包与 bbox 问题"
description: "JavaScript SDK 0.4.0 可用 Valen.local 运行 Valen-Decision-1.5 的 ONNX 模型包，并为 Decisions 和 SystemOne 新增 bbox 问题。"
date: 2026-11-10T12:53:23Z
tags: [javascript-sdk]
product: JavaScript SDK
version: "0.4.0"
github: https://github.com/Valen-Team/valen-sdk-js/tree/npm-v0.4.0
registry: https://www.npmjs.com/package/@valen-team/sdk/v/0.4.0
---

## 亮点

- **`Valen.local` 支持 Valen-Decision-1.5。** 编译器记录状态前缀和问题块，决策图接收模型训练时使用的块注意力掩码（`block_mask`）。输出与原生模型一致；Valen-Decision-1.0 模型包照常运行。
- **`bbox` 问题。** 新增 `bbox(instructions, image = 0)` 辅助函数，以及包含 `bbox`、`point` 和 `confidence` 的 `BboxQuestion`、`BboxAnswer` 类型，Decisions 和 SystemOne 均可使用。本地推理用模型包的定位图回答；`Valen.remote` 把它们转发给支持的服务端。

## 变更

- 对 Valen-Decision-1.5，Noul rubric（带 `true` 和 `false` 的 `criteria`）会像原生模型一样折叠进指令。

## 安装

```bash
npm install @valen-team/sdk@0.4.0
```
