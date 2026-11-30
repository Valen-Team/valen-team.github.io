---
title: 校准与自动处理
description: 用实测结果选择自动分流的范围，把人工留给需要复核的工单。
mdx:
  format: mdx
---

# 把明确的工单交给 Valen

Valen 为候选意图返回概率。你可以让符合规则的工单自动分流，其余交给人工复核。

## 能分担多少工作，看实测

在 BANKING77 的测试划分上，Valen-Decision-1.5-0.8B 使用按 5% 验证目标提前选定的规则，自动接受了 **1,276 条中的 783 条**，其中 **27 条分错**：自动处理比例为 **61.4%**，这部分的错误率为 **3.45%**。同一目标下，Valen-Decision-1.5-2B 接受 881 条（69.0%），分错 20 条（2.27%）；Valen-Decision-1.5-4B 接受 971 条（76.1%），分错 18 条（1.85%）。

目标越严，自动处理的比例越小。按 2% 目标，2B 接受 634 条、分错 5 条（0.79%），4B 接受 654 条、分错 3 条（0.46%），0.8B 没有符合条件的规则。按 1% 目标，三个规格都没有符合条件的规则，全部工单交给人工复核。


:::note[范围]
这是英文、77 个候选意图的基准结果。
:::

你可以在[发布模型实测](/zh-Hans/docs/valen/reliability/)中切换模型和验证目标，查看对应的处理比例、错误数及完整实验范围。

## 用你的数据，决定交给它多少

校准用带标签的业务样本检查和调整模型报出的概率。工具会给出自动处理比例、错误数和人工复核量，帮助你判断是否值得接入。

校准参数的拟合不需要重新训练模型。参数与分流规则可以保存，复用于同一模型和运行配置；是否采用，以自己独立测试的结果为准。

[校准工单分流示例](/zh-Hans/cookbook/calibrated-routing/)包含数据格式、校准命令和分流代码，返回 `automatic` 或 `human_review`，便于接入现有队列。

## 下一步

<Cards>
<Card title="运行工单分流示例" href="/zh-Hans/cookbook/calibrated-routing/" icon="book-open">在带标签的工单上校准，分流到自动处理或人工复核。</Card>
<Card title="在线试一条工单" href="/zh-Hans/?example=ticket" icon="zap">把一条工单发给托管模型，查看返回的概率。</Card>
<Card title="发布模型实测" href="/zh-Hans/docs/valen/reliability/" icon="chart-column">比较不同模型和验证目标。</Card>
<Card title="如何使用概率" href="/zh-Hans/docs/valen/probabilities/" icon="scale">阈值、置信度与重新验证。</Card>
</Cards>
