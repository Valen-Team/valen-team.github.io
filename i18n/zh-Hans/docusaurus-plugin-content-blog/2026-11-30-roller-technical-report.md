---
slug: roller-technical-report
title: "Roller 技术报告上线 arXiv 与 Hugging Face Daily Papers"
description: "《Roller: Agent Trajectory Collection Across Models and Harnesses》（arXiv:2611.40591）现已在 arXiv 与 Hugging Face Daily Papers 公开。"
authors: [valen]
tags: [papers, agents, tooling]
---

技术报告 **Roller: Agent Trajectory Collection Across Models and Harnesses** 现已在 [arXiv (2611.40591)](https://arxiv.org/abs/2611.40591)（[PDF](https://arxiv.org/pdf/2611.40591)）公开，并上线 [Hugging Face Daily Papers](https://huggingface.co/papers/2611.40591)。

<!-- truncate -->

## 报告核心内容

- **请求级轨迹保真**：剖析工具裁剪、系统提示词注入与上下文压缩导致会话日志与真实模型输入不一致的问题，介绍 Roller 如何在 8 种 Harness 中捕获逐次请求、token ID 与 logprob。
- **感知上下文压缩的 SFT 与多模态导出**：从同一运行目录导出 `sft.jsonl`、分段 `sft_segments/`、XTuner 多模态 JSONL、ATIF 以及自动脱敏的 Hugging Face 数据集。
- **可复现 Benchmark 评分**：在一次性 Docker 容器或远程沙箱中统一运行 Claude Code、Codex、OpenClaw、Hermes、OpenCode、DeepSeek Harness、Pi Agent 与 Stirrup，覆盖 7 个主流 Benchmark。

## 相关链接

- **arXiv**：[https://arxiv.org/abs/2611.40591](https://arxiv.org/abs/2611.40591)（[PDF](https://arxiv.org/pdf/2611.40591)）
- **Hugging Face Daily Paper**：[https://huggingface.co/papers/2611.40591](https://huggingface.co/papers/2611.40591)
- **公开数据集**：[Roller-WildClawBench-Trajectories](https://huggingface.co/datasets/Valen-Team/Roller-WildClawBench-Trajectories)
- **代码与文档**：[Valen-Team/Roller](https://github.com/Valen-Team/Roller) · [Roller 文档](/zh-Hans/roller/)

## 引用

```bibtex
@article{valen2026roller,
  title   = {Roller: Agent Trajectory Collection Across Models and Harnesses},
  author  = {{Valen Team}},
  journal = {arXiv preprint arXiv:2611.40591},
  year    = {2026},
  url     = {https://arxiv.org/abs/2611.40591}
}
```
