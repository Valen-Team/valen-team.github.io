---
slug: roller-technical-report
title: "Roller Technical Report on arXiv and Hugging Face Daily Papers"
description: "Roller: Agent Trajectory Collection Across Models and Harnesses (arXiv:2611.40591) is now available on arXiv and Hugging Face Daily Papers."
authors: [valen]
tags: [papers, agents, tooling]
---

The technical report **Roller: Agent Trajectory Collection Across Models and Harnesses** is now available on [arXiv (2611.40591)](https://arxiv.org/abs/2611.40591) ([PDF](https://arxiv.org/pdf/2611.40591)) and [Hugging Face Daily Papers](https://huggingface.co/papers/2611.40591).

<!-- truncate -->

## What the report covers

- **Wire-level trajectory fidelity**: why runtime session logs diverge from exact model inputs after tool pruning, system prompt injection and context compaction—and how Roller captures verified per-call requests, token IDs and logprobs across eight agent Harnesses.
- **Compaction-aware SFT & multimodal export**: exporting clean `sft.jsonl`, segmented `sft_segments/`, XTuner multimodal JSONL, ATIF and redacted Hugging Face datasets from one unified run directory.
- **Reproducible benchmark grading**: running Claude Code, Codex, OpenClaw, Hermes, OpenCode, DeepSeek Harness, Pi Agent and Stirrup in disposable Docker containers or remote sandboxes across seven benchmark suites.

## Links

- **arXiv**: [https://arxiv.org/abs/2611.40591](https://arxiv.org/abs/2611.40591) ([PDF](https://arxiv.org/pdf/2611.40591))
- **Hugging Face Daily Paper**: [https://huggingface.co/papers/2611.40591](https://huggingface.co/papers/2611.40591)
- **Dataset**: [Roller-WildClawBench-Trajectories](https://huggingface.co/datasets/Valen-Team/Roller-WildClawBench-Trajectories)
- **Code & docs**: [Valen-Team/Roller](https://github.com/Valen-Team/Roller) · [Roller documentation](/roller/)

## Citation

```bibtex
@article{valen2026roller,
  title   = {Roller: Agent Trajectory Collection Across Models and Harnesses},
  author  = {{Valen Team}},
  journal = {arXiv preprint arXiv:2611.40591},
  year    = {2026},
  url     = {https://arxiv.org/abs/2611.40591}
}
```
