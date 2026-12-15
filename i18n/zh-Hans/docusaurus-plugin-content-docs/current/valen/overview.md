---
title: Valen
slug: /valen/
description: 开放的多模态 System One 决策模型。
mdx:
  format: mdx
---

# Valen 是什么

Valen 是一个用于分类、判断和评分的多模态模型。你提供文本、图片或视频，以及问题和候选答案，模型返回每个候选答案的概率。

例如：给一条客户消息，判断它是在修改地址还是取消订单；给一张商品图片，判断它是否符合要求。

[第一次调用](./getting-started.md)无需下载模型；阅读 [Valen-Decision-1.5 技术报告](https://arxiv.org/abs/2612.19976)（[HF Daily Paper](https://huggingface.co/papers/2612.19976)），或从[教程](/zh-Hans/cookbook/)的完整应用示例开始。

## 选择模型

| 模型 | 原生权重 / Transformers | ONNX Runtime | GGUF / 定制运行时 |
| --- | --- | --- | --- |
| Valen-Decision-1.5 0.8B | [Valen-Decision-1.5-0.8B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B) | [Valen-Decision-1.5-0.8B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-ONNX) | [Valen-Decision-1.5-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-GGUF) |
| Valen-Decision-1.5 2B | [Valen-Decision-1.5-2B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B) | [Valen-Decision-1.5-2B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-ONNX) | [Valen-Decision-1.5-2B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-GGUF) |
| Valen-Decision-1.5 4B | [Valen-Decision-1.5-4B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B) | [Valen-Decision-1.5-4B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-ONNX) | [Valen-Decision-1.5-4B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-GGUF) |
| Valen-Decision-1.5 9B | [Valen-Decision-1.5-9B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B) | [Valen-Decision-1.5-9B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-ONNX) | [Valen-Decision-1.5-9B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-GGUF) |
| Valen-Decision-1.5 27B | [Valen-Decision-1.5-27B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B) | [Valen-Decision-1.5-27B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-ONNX) | [Valen-Decision-1.5-27B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-GGUF) |
| Valen-Decision-1.0 0.8B | [Valen-0.8B](https://huggingface.co/Valen-Team/Valen-0.8B) | [Valen-0.8B-ONNX](https://huggingface.co/Valen-Team/Valen-0.8B-ONNX) | [Valen-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-0.8B-GGUF) |
| Valen-Decision-1.0 2B | [Valen-2B](https://huggingface.co/Valen-Team/Valen-2B) | [Valen-2B-ONNX](https://huggingface.co/Valen-Team/Valen-2B-ONNX) | [Valen-2B-GGUF](https://huggingface.co/Valen-Team/Valen-2B-GGUF) |
| Valen-Decision-1.0 4B | [Valen-4B](https://huggingface.co/Valen-Team/Valen-4B) | [Valen-4B-ONNX](https://huggingface.co/Valen-Team/Valen-4B-ONNX) | [Valen-4B-GGUF](https://huggingface.co/Valen-Team/Valen-4B-GGUF) |

导出格式与历史版本见 [Hugging Face 组织](https://huggingface.co/Valen-Team)。

## 四类问题

- **Choice**：在命名候选项之间分配概率。
- **Noul**：估计命题为真或假的概率。
- **Score**：在有序等级上输出概率分布。
- **Bbox**：在图片中定位指令描述的目标并返回边界框。Valen-Decision-1.5 通过 Transformers、[ONNX SDK](/zh-Hans/docs/valen/onnx/#bbox-问题)、[GGUF 运行时](/zh-Hans/docs/valen/gguf/#带图片的-bbox-请求)以及 [vLLM](/zh-Hans/docs/valen/vllm-plugin/) 和 [SGLang](/zh-Hans/docs/valen/sglang-plugin/) 插件回答 [bbox 问题](/zh-Hans/docs/valen/bbox/)。

同一个状态可以由多个问题共享。完整语义见[数据格式](/zh-Hans/docs/valen/data-format/)与[多问题共享计算](/zh-Hans/docs/valen/qwen-shared-state/)。

:::note[两种协议]
SystemOne 使用 `noul` 表达是非判断并返回同名字段；Decisions 使用 `predicate` 并返回 `probability`。Transformers 与 ONNX SDK 均支持两种协议，HTTP 端点结构见 [API 文档](/zh-Hans/docs/valen/api/)。
:::

## 选择运行方式

| 需求 | 接入方式 |
| --- | --- |
| C++ Linux CPU HTTP / GGUF | [Valen custom llama-server](/zh-Hans/docs/valen/gguf/) |
| 原生 PyTorch 模型与 CUDA 推理 | [Transformers](/zh-Hans/docs/valen/quickstart/) |
| 应用内 CPU / CUDA、Node.js 或浏览器推理 | [ONNX 与 Python / JavaScript SDK](/zh-Hans/docs/valen/onnx/) |
| 原生 C++ 文本集成 | [C++ 示例](https://github.com/Valen-Team/valen-sdk-cpp) |
| 部署 GPU HTTP 服务 | [SGLang](/zh-Hans/docs/valen/sglang/) · [vLLM](/zh-Hans/docs/valen/vllm/) |
| 调用已有服务，无需本地权重 | [HTTP API](/zh-Hans/docs/valen/api/) |

不确定选哪种？[版本选择](/zh-Hans/docs/valen/choosing/)从你的设备和任务出发给出建议。

## 开始使用

<Cards>
<Card title="第一次调用" href="/zh-Hans/docs/valen/getting-started/" icon="zap">向托管 API 发一次请求，无需下载模型。</Card>
<Card title="版本选择" href="/zh-Hans/docs/valen/choosing/" icon="scale">按设备和任务选择尺寸、格式和后端。</Card>
<Card title="本地运行" href="/zh-Hans/docs/valen/quickstart/" icon="laptop">用 Transformers 加载原生权重，或使用 ONNX SDK。</Card>
<Card title="图像与视频输入" href="/zh-Hans/docs/valen/data-format/#图片和视频" icon="file-text">在请求或训练记录中放入媒体。</Card>
<Card title="模型架构" href="/zh-Hans/docs/valen/architecture/" icon="book-open">模型如何给候选打分，附配置参考。</Card>
<Card title="评测" href="/zh-Hans/docs/valen/evaluation/" icon="chart-column">评测检查点，或用 JevalKit 比较模型。</Card>
</Cards>

更多路径：通过 [SGLang](/zh-Hans/docs/valen/sglang/) 或 [vLLM](/zh-Hans/docs/valen/vllm/) 部署服务，运行 [ONNX SDK](/zh-Hans/docs/valen/onnx/) 或 [GGUF](/zh-Hans/docs/valen/gguf/)，阅读[托管 API 入门](/zh-Hans/docs/valen/api/)与[配置参考](/zh-Hans/docs/valen/configuration/)，或通过 [JevalKit](/zh-Hans/docs/jevalkit/) 比较模型。

[源码仓库](https://github.com/Valen-Team/Valen) · [教程](/zh-Hans/cookbook/) · [体验 Demo](https://huggingface.co/spaces/Valen-Team/Valen-API)

<a id="最新动态"></a>
