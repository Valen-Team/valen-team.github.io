---
title: Fine-tuning
description: Adapt Valen to your own labeled examples with LoRA or full fine-tuning, then compare it with the starting model on the same test.
mdx:
  format: mdx
---

# Fine-tune Valen on your data

Fine-tuning uses your labeled examples to adapt an existing model, for example to your company's support-ticket categories. Start with Valen-Decision-1.5-0.8B and LoRA, which updates a small subset of parameters for an initial experiment.

:::tip[Runnable example]
The [domain fine-tuning Cookbook](/cookbook/domain-finetuning/) includes a data template and runnable steps.
:::

<Steps>

## Split your data

Split your data into train, validation and test by source or conversation. Keep duplicates and their rewrites in one split. See [data format](./data-format.md).

## Configure the run

Copy `configs/train/qwen/sft_finetune_lora.json`. Set the cached complete model directory, training data and a new output directory. See [configuration](./configuration.md).

```bash
cp configs/train/qwen/sft_finetune_lora.json finetune.json
```

## Train

```bash
python -m valen.train --config finetune.json
```

## Compare with the starting model

Compare with the starting model on the same independent test. Use validation to choose settings and thresholds. See [Evaluate a checkpoint](./evaluation.md).

</Steps>

:::note[LoRA or full fine-tuning]
Use full fine-tuning when you need to update the whole backbone and have the memory budget; start from `sft_finetune_full.json`. LoRA still loads the full frozen backbone; it is not 4-bit training.
:::

## Training from a Qwen base

A Qwen base needs a new decision head: train Mixer warmup, then joint SFT. The [shared-state recipe](./qwen-shared-state.md) covers this path. These stages are supervised training, not language-model pretraining. RLCD remains experimental.

## Next steps

<Cards>
<Card title="Save, resume and export" href="/docs/valen/checkpoints/" icon="database">Keep a step, continue a run and export a deployable model.</Card>
<Card title="Training configuration" href="/docs/valen/configuration/" icon="sliders-horizontal">The fields to set and how to lower memory.</Card>
<Card title="Evaluate a checkpoint" href="/docs/valen/evaluation/" icon="chart-column">Metrics on your own independent test set.</Card>
<Card title="Domain fine-tuning recipe" href="/cookbook/domain-finetuning/" icon="book-open">A data template and a recorded training smoke run.</Card>
</Cards>
