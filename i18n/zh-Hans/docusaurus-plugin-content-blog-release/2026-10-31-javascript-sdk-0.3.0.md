---
slug: javascript-sdk-0.3.0
title: "JavaScript SDK 0.3.0 — 回答校验与可选的视频依赖"
description: "JavaScript SDK 0.3.0 校验类型化回答，新增请求预算与预热，自动推断问题和回答类型，并把浏览器视频解码改为可选的 peer 依赖。"
date: 2026-10-31T01:36:10Z
tags: [javascript-sdk]
product: JavaScript SDK
version: "0.3.0"
github: https://github.com/Valen-Team/valen-sdk-js/releases/tag/npm-v0.3.0
registry: https://www.npmjs.com/package/@valen-team/sdk/v/0.3.0
---

## 升级须知

- 浏览器视频解码改用可选的 `mediabunny` peer 依赖：`npm install mediabunny@1.62.1`。只用 HTTP 的安装没有运行时依赖，也避免了无关的 WebCodecs 全局类型冲突。
- 类型化调用会拒绝格式错误的响应；原始的 `predict` 仍可使用。超时和资源归属的约定见 `contracts/README.md`。

## 变更

- 按请求中的名称、类型、候选项和有限概率分布校验类型化回答。原始的 `predict` 仍可使用。此前被接受的格式错误响应现在会明确报错。
- 请求总时长预算、带抖动的 Retry-After、稳定的超时与响应错误，以及只含元数据的事件钩子。
- 本地加载阶段、运行时信息和代表性请求预热；补充并发与资源归属说明。
- 带版本的跨语言协议与公式测试数据，以及对已安装软件包的冒烟测试。
- 自动推断 SystemOne 的问题名称、回答类型和 Choice 字面量；推断 Decisions 元组的回答类型和候选值。
- 重试等待结束后移除 abort 监听器，保留取消原因，公开的 close 可重复调用。

## 安装

```bash
npm install @valen-team/sdk@0.3.0
```
