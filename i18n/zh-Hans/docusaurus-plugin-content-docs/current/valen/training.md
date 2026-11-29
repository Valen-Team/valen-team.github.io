---
title: 模型微调
description: 用 LoRA 或全量微调让 Valen 适应自己的标注数据，再在同一测试集上与原模型比较。
mdx:
  format: mdx
---

# 用自己的数据微调 Valen

微调就是用自己的标注数据继续训练已有模型，例如让 Valen 学习你公司的客服分类规则。建议从 Valen-Decision-1.5-0.8B 的 LoRA 微调开始，只更新少量参数，先做小规模尝试。

:::tip[可运行的示例]
[领域微调 Cookbook](/zh-Hans/cookbook/domain-finetuning/)包含数据模板和可直接运行的完整步骤。
:::

<Steps>

## 划分数据

按来源或会话划分 train、validation、test；重复内容及其改写留在同一划分。格式见[数据准备](./data-format.md)。

## 配置训练

复制 `configs/train/qwen/sft_finetune_lora.json`，填写本地完整模型、训练数据和新的输出目录。见[训练配置](./configuration.md)。

```bash
cp configs/train/qwen/sft_finetune_lora.json finetune.json
```

## 训练

```bash
python -m valen.train --config finetune.json
```

## 与原模型比较

用同一独立 test 比较原模型与微调模型；用 validation 选择参数和阈值。见[评测检查点](./evaluation.md)。

</Steps>

:::note[LoRA 还是全量微调]
需要更新整个骨干且有足够显存时，使用 `sft_finetune_full.json`。LoRA 仍需加载完整骨干，不是 4-bit 训练。
:::

## 从 Qwen 基座训练

Qwen 基座需要新建决策头：先做 Mixer warmup，再做 joint SFT。具体见 [Shared-state](./qwen-shared-state.md)。这是监督训练，不是语言模型预训练；RLCD 为实验性方法。

## 下一步

<Cards>
<Card title="保存、恢复与导出" href="/zh-Hans/docs/valen/checkpoints/" icon="database">保留某一步、继续训练，并导出可部署的模型。</Card>
<Card title="训练配置" href="/zh-Hans/docs/valen/configuration/" icon="sliders-horizontal">需要填写的字段，以及如何降低显存。</Card>
<Card title="评测检查点" href="/zh-Hans/docs/valen/evaluation/" icon="chart-column">在自己的独立测试集上计算指标。</Card>
<Card title="领域微调教程" href="/zh-Hans/cookbook/domain-finetuning/" icon="book-open">数据模板与一次实际训练冒烟记录。</Card>
</Cards>
