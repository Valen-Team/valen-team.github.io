---
title: 一起构建
sidebar_label: 参与贡献
description: 模型、评测、数据与文档贡献分别提交到哪里，以及 issue 中需要包含什么。
---

# 一起构建

欢迎贡献模型、评测任务、数据、文档和智能体应用。

## 选择对应仓库

- **[Valen](https://github.com/Valen-Team/Valen)**：模型实现、推理、训练、视觉决策与部署运行时。
- **[JevalKit](https://github.com/Valen-Team/JevalKit)**：模型适配器、Benchmark 集成、评分与评测结果。
- **[Roller](https://github.com/Valen-Team/Roller)**：Agent 轨迹采集、Harness 适配、Benchmark 评分、远程沙箱与 SFT/数据集导出。
- **[Valen Skydive](https://github.com/Valen-Team/valen-skydive)**：桌面 Agent、本机/实时语音、双脑复核与 MCP 服务。
- **SDK、集成与资源列表**：[Python SDK](https://github.com/Valen-Team/valen-sdk-python)、[JavaScript SDK](https://github.com/Valen-Team/valen-sdk-js)、[C++ SDK](https://github.com/Valen-Team/valen-sdk-cpp)、[valen-integrations](https://github.com/Valen-Team/valen-integrations)、[skills](https://github.com/Valen-Team/skills) 与 [Awesome-RSI](https://github.com/Valen-Team/Awesome-RSI)。

## 报告问题

请提供仓库版本、环境、完整命令和最小可复现示例。涉及评测结果时，请提供模型检查点、数据版本或摘要，以及评分协议。

[提交 Valen Issue](https://github.com/Valen-Team/Valen/issues) · [提交 JevalKit Issue](https://github.com/Valen-Team/JevalKit/issues) · [提交 Roller Issue](https://github.com/Valen-Team/Roller/issues) · [提交 Valen Skydive Issue](https://github.com/Valen-Team/valen-skydive/issues)

## 完善评测覆盖

推荐 Benchmark 或已经发布的决策模型时，请链接原始发布并说明输入输出接口。详见[接入模型](/zh-Hans/docs/jevalkit/models/)与 [Benchmark 协议](/zh-Hans/docs/jevalkit/benchmarks/)。

## 改进文档

本站就是文档的维护源：不清晰的步骤或失效示例请在 [valen-team.github.io](https://github.com/Valen-Team/valen-team.github.io/issues) 反馈；问题出在代码时，到对应项目仓库反馈。

