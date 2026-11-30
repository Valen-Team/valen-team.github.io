---
title: JevalKit
slug: /jevalkit/
description: A common ground for evaluating Jev-like decision models, with one command across benchmarks, prepared datasets and model adapters.
mdx:
  format: mdx
---

# JevalKit

JevalKit is open source. Its unified model interfaces and prepared evaluation datasets let you evaluate models without preparing each benchmark in a separate repository.

## What's included

- A common evaluation command across **eight benchmark families**.
- Prepared evaluation data in **ten TSV views**, plus Decision Index 0.4.1 public Text/Vision tracks prepared locally.
- Adapters for **twenty-four model families**, including Valen-Decision-1.5.
- Saved predictions, manifests, probability metrics, and leaderboard exports.


:::note[Registered is not evaluated]
Registration does not imply a completed evaluation. The [leaderboard](https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard) distinguishes full evaluations, smoke tests, and imported predictions. See its manifests for coverage and provenance.
:::

## Start evaluating

<Cards>
<Card title="Run your first evaluation" href="/docs/jevalkit/quickstart/" icon="rocket">Install JevalKit, download data and a model, and evaluate.</Card>
<Card title="Model integrations" href="/docs/jevalkit/models/" icon="bot">Set up a model's native dependencies.</Card>
<Card title="Benchmark protocols" href="/docs/jevalkit/benchmarks/" icon="list-checks">Read each benchmark's scoring protocol.</Card>
<Card title="Leaderboard" href="https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard" icon="trophy">Explore full evaluations and their manifests.</Card>
</Cards>

## Add an integration

Open an [issue](https://github.com/Valen-Team/JevalKit/issues) with the model or benchmark ID. Include the author release and a minimal usage example where available.

[GitHub](https://github.com/Valen-Team/JevalKit) · [Datasets](https://huggingface.co/datasets/Valen-Team/JevalKit_Datasets) · [Leaderboard](https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard)

