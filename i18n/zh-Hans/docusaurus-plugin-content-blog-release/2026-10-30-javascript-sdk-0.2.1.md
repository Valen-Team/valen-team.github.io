---
slug: javascript-sdk-0.2.1
title: "JavaScript SDK 0.2.1 — API 错误、请求取消与 CommonJS"
description: "JavaScript SDK 0.2.1 对 HTTP 错误抛出 ValenAPIError，新增单个请求的 signal 和 timeout，为 System One 回答加上类型，并支持用 require 加载。"
date: 2026-10-30T02:18:19Z
tags: [javascript-sdk]
product: JavaScript SDK
version: "0.2.1"
github: https://github.com/Valen-Team/valen-sdk-js/tree/npm-v0.2.1
registry: https://www.npmjs.com/package/@valen-team/sdk/v/0.2.1
---

## 升级须知

需要 Node.js 22.12+。

## 变更

- HTTP 错误响应抛出 `ValenAPIError`：非 JSON 的错误页（例如网关返回的 HTML 502）保留状态码、请求 ID 和文本，网络故障保留其 `cause`。
- 自部署服务返回的 `{"error": {"message": ...}}` 会作为错误信息，托管 API 的 `x-llm-proxy-request-id` 会填入 `requestId`。
- 请求支持 `signal` 和 `timeout` 选项，可取消单个请求或为它单独设置超时。被取消的请求会立即以 signal 的原因 reject（包括重试间隔期间），且不再重试。传入 `signal` 时使用 `AbortSignal.any`；不传时行为不变。
- Node 发送 `User-Agent: valen-sdk-js/<version>`，并导出 `VERSION`。
- CommonJS 可以 `require('@valen-team/sdk')`。
- System One 回答按 `type` 区分类型（`NoulAnswer`、`SystemOneChoiceAnswer`、`SystemOneScoreAnswer`，评分回答带 `legend`），`predict` 针对这些请求形态返回 `DecisionResponse` 或 `SystemOneResponse`。
- 从 `npm-v*` tag 通过 GitHub Actions 发布，并附带 npm provenance。

## 安装

```bash
npm install @valen-team/sdk@0.2.1
```
