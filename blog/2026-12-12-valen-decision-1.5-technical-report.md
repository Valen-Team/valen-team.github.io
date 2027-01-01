---
slug: valen-decision-1.5-technical-report
title: "Valen-Decision-1.5 Technical Report"
shortTitle: "Decision 1.5 report"
description: "How Valen makes a decision and locates the evidence in one pass, and how we measure the reliability of its scores."
product: Valen
authors: [valen]
tags: [papers, models]
---

The **Valen-Decision-1.5 Technical Report** is now public on [arXiv (2612.19976)](https://arxiv.org/abs/2612.19976) ([PDF](https://arxiv.org/pdf/2612.19976)) and featured on [Hugging Face Daily Papers](https://huggingface.co/papers/2612.19976).

<!-- truncate -->

## What the report covers

- **Block-bidirectional dual-head architecture**: shared prefix computation over text, images and video with a bidirectional decision block and per-question bounding-box grounding blocks in a single forward pass.
- **Scaling from 0.8B to 27B**: systematic evaluation across five parameter scales on text, image and video decision benchmarks, including Jev Decision Index and VisualDecisionBench.
- **Probability calibration & reliability**: analysis of negative log-likelihood, Brier score, threshold routing and human-review bands for production decision pipelines.
- **Open deployment stack**: native PyTorch/Transformers weights, modular ONNX bundles (CPU, CUDA and WebGPU), Valen-patched GGUF runtime, vLLM and SGLang serving plugins, and fine-tuning recipes.

## Links

- **arXiv**: [https://arxiv.org/abs/2612.19976](https://arxiv.org/abs/2612.19976) ([PDF](https://arxiv.org/pdf/2612.19976))
- **Hugging Face Daily Paper**: [https://huggingface.co/papers/2612.19976](https://huggingface.co/papers/2612.19976)
- **Models**: [Valen-Decision-1.5 collection](https://huggingface.co/collections/Valen-Team/valen-decision-15)
- **Code & docs**: [Valen-Team/Valen](https://github.com/Valen-Team/Valen) · [Documentation](/valen/docs/)

## Citation

```bibtex
@article{valen2026decision15,
  title   = {Valen-Decision-1.5 Technical Report},
  author  = {{Valen Team}},
  journal = {arXiv preprint arXiv:2612.19976},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.19976}
}
```
