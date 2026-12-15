---
slug: valen-decision-1.5-technical-report
title: "Valen-Decision-1.5 技术报告上线 arXiv 与 Hugging Face Daily Papers"
description: "Valen-Decision-1.5 技术报告（arXiv:2612.19976）现已在 arXiv 与 Hugging Face Daily Papers 公开。"
authors: [valen]
tags: [papers, models]
---

**Valen-Decision-1.5 Technical Report** 现已在 [arXiv (2612.19976)](https://arxiv.org/abs/2612.19976)（[PDF](https://arxiv.org/pdf/2612.19976)）公开发布，并同步登陆 [Hugging Face Daily Papers](https://huggingface.co/papers/2612.19976)。

<!-- truncate -->

## 报告核心内容

- **分块双向双头架构**：在一次前向传播中共享文本、图像与视频前缀计算，同时输出决策概率分布与视觉定位框（bbox）。
- **0.8B 至 27B 缩放评测**：在 Jev Decision Index、VisualDecisionBench 等文本、图像与视频决策基准上系统评测五个模型尺寸的表现。
- **概率校准与可靠性**：分析 NLL、Brier 分数、校准阈值分流以及人工复核区间在真实业务流水线中的行为。
- **全栈开放部署**：提供原生 Transformers 权重、模块化 ONNX 包（CPU/CUDA/WebGPU）、Valen 补丁版 GGUF 运行时、vLLM/SGLang 推理插件以及微调代码。

## 相关链接

- **arXiv**：[https://arxiv.org/abs/2612.19976](https://arxiv.org/abs/2612.19976)（[PDF](https://arxiv.org/pdf/2612.19976)）
- **Hugging Face Daily Paper**：[https://huggingface.co/papers/2612.19976](https://huggingface.co/papers/2612.19976)
- **模型合集**：[Valen-Decision-1.5 collection](https://huggingface.co/collections/Valen-Team/valen-decision-15)
- **代码与文档**：[Valen-Team/Valen](https://github.com/Valen-Team/Valen) · [官方文档](/zh-Hans/docs/valen/)

## 引用

```bibtex
@article{valen2026decision15,
  title   = {Valen-Decision-1.5 Technical Report},
  author  = {{Valen Team}},
  journal = {arXiv preprint arXiv:2612.19976},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.19976}
}
```
