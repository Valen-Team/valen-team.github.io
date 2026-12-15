---
title: Valen
slug: /valen/
description: An open multimodal System One decision model.
mdx:
  format: mdx
---

# What is Valen?

Valen is a multimodal model for classification, yes/no decisions and ratings. Give it text, images or video, a question and possible answers; it returns a probability for each answer.

For example, classify a customer message as an address change or cancellation, or check whether a product image meets your requirements.

[Try your first call](./getting-started.md) without downloading a model, read the [Valen-Decision-1.5 Technical Report](https://arxiv.org/abs/2612.19976) ([HF Daily Paper](https://huggingface.co/papers/2612.19976)), or build from a complete [Cookbook example](/cookbook/).

## Choose a model

| Model | Native weights / Transformers | ONNX Runtime | GGUF / custom runtime |
| --- | --- | --- | --- |
| Valen-Decision-1.5 0.8B | [Valen-Decision-1.5-0.8B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B) | [Valen-Decision-1.5-0.8B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-ONNX) | [Valen-Decision-1.5-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-GGUF) |
| Valen-Decision-1.5 2B | [Valen-Decision-1.5-2B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B) | [Valen-Decision-1.5-2B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-ONNX) | [Valen-Decision-1.5-2B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-GGUF) |
| Valen-Decision-1.5 4B | [Valen-Decision-1.5-4B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B) | [Valen-Decision-1.5-4B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-ONNX) | [Valen-Decision-1.5-4B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-GGUF) |
| Valen-Decision-1.5 9B | [Valen-Decision-1.5-9B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B) | [Valen-Decision-1.5-9B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-ONNX) | [Valen-Decision-1.5-9B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-GGUF) |
| Valen-Decision-1.5 27B | [Valen-Decision-1.5-27B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B) | [Valen-Decision-1.5-27B-ONNX](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-ONNX) | [Valen-Decision-1.5-27B-GGUF](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-GGUF) |
| Valen-Decision-1.0 0.8B | [Valen-0.8B](https://huggingface.co/Valen-Team/Valen-0.8B) | [Valen-0.8B-ONNX](https://huggingface.co/Valen-Team/Valen-0.8B-ONNX) | [Valen-0.8B-GGUF](https://huggingface.co/Valen-Team/Valen-0.8B-GGUF) |
| Valen-Decision-1.0 2B | [Valen-2B](https://huggingface.co/Valen-Team/Valen-2B) | [Valen-2B-ONNX](https://huggingface.co/Valen-Team/Valen-2B-ONNX) | [Valen-2B-GGUF](https://huggingface.co/Valen-Team/Valen-2B-GGUF) |
| Valen-Decision-1.0 4B | [Valen-4B](https://huggingface.co/Valen-Team/Valen-4B) | [Valen-4B-ONNX](https://huggingface.co/Valen-Team/Valen-4B-ONNX) | [Valen-4B-GGUF](https://huggingface.co/Valen-Team/Valen-4B-GGUF) |

Released formats and earlier checkpoints are listed in the [Hugging Face organization](https://huggingface.co/Valen-Team).

## Four question types

- **Choice:** distribute probability across named options.
- **Noul:** estimate whether a statement is true or false.
- **Score:** assign probability to ordered grades.
- **Bbox:** locate what the instructions describe in an image and return a box. Valen-Decision-1.5 answers [bbox questions](/docs/valen/bbox/) through Transformers, the [ONNX SDKs](/docs/valen/onnx/#bbox-questions), the [GGUF runtime](/docs/valen/gguf/#bbox-request-with-an-image) and the [vLLM](/docs/valen/vllm-plugin/) and [SGLang](/docs/valen/sglang-plugin/) plugins.

The same state can be shared by multiple questions. Read the [data format](/docs/valen/data-format/) and [shared-state execution guide](/docs/valen/qwen-shared-state/) for the full semantics.

:::note[Two protocols]
SystemOne names true/false questions `noul` and returns the same field; Decisions uses `predicate` and returns `probability`. Both Transformers and ONNX SDKs support these protocols. See the [API reference](/docs/valen/api/) for HTTP endpoint schemas.
:::

## Choose a runtime

| Goal | Integration |
| --- | --- |
| C++ Linux CPU HTTP / GGUF | [Valen custom llama-server](/docs/valen/gguf/) |
| Native PyTorch model and CUDA inference | [Transformers](/docs/valen/quickstart/) |
| In-app CPU / CUDA, Node.js or browser inference | [ONNX and Python / JavaScript SDKs](/docs/valen/onnx/) |
| Native C++ text integration | [C++ example](https://github.com/Valen-Team/valen-sdk-cpp) |
| Serve a GPU HTTP API | [SGLang](/docs/valen/sglang/) · [vLLM](/docs/valen/vllm/) |
| Call an existing service without local weights | [HTTP API](/docs/valen/api/) |

Not sure which one fits? [Version selection](/docs/valen/choosing/) starts from your device and task.

## Get started

<Cards>
<Card title="First call" href="/docs/valen/getting-started/" icon="zap">Send one request to the hosted API without downloading a model.</Card>
<Card title="Choose a version" href="/docs/valen/choosing/" icon="scale">Pick a size, format and backend for your device and task.</Card>
<Card title="Run locally" href="/docs/valen/quickstart/" icon="laptop">Load the native weights with Transformers, or use the ONNX SDKs.</Card>
<Card title="Image and video inputs" href="/docs/valen/data-format/#images-and-video" icon="file-text">Put media into a request or a training record.</Card>
<Card title="Architecture" href="/docs/valen/architecture/" icon="book-open">How the model scores candidates, with the configuration reference.</Card>
<Card title="Evaluate" href="/docs/valen/evaluation/" icon="chart-column">Evaluate a checkpoint, or compare models with JevalKit.</Card>
</Cards>

More paths: serve with [SGLang](/docs/valen/sglang/) or [vLLM](/docs/valen/vllm/), run the [ONNX SDKs](/docs/valen/onnx/) or [GGUF](/docs/valen/gguf/), follow the [hosted API quickstart](/docs/valen/api/), read the [configuration reference](/docs/valen/configuration/), or compare models with [JevalKit](/docs/jevalkit/).

[Source repository](https://github.com/Valen-Team/Valen) · [Cookbook](/cookbook/) · [Try the demo](https://huggingface.co/spaces/Valen-Team/Valen-API)

<a id="news"></a>
