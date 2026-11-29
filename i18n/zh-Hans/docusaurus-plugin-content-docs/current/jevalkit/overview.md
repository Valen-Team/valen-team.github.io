---
title: JevalKit
slug: /jevalkit/
description: 为 Jev 类决策模型提供共同的评测基础：一条命令覆盖多个基准，附整理好的数据集和模型适配器。
mdx:
  format: mdx
---

# JevalKit

JevalKit 是开源项目。它提供统一的模型接口和预处理评测数据，无需在多个仓库中分别准备 Benchmark，即可运行评测。

## 包含哪些能力

- 统一评测命令，覆盖 **8 类 Benchmark**。
- 整理好的 **10 份 TSV 数据视图**，另可在本地准备 Decision Index 0.4.1 公开 Text/Vision 轨道。
- 已注册 **24 个模型家族**的适配器，包括 Valen-Decision-1.5。
- 保存预测、来源清单、概率指标与排行榜导出。


:::note[注册不等于已评测]
模型注册不代表完成了完整实测。[排行榜](https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard)区分完整评测、冒烟检查和导入预测，具体覆盖与来源见各结果清单。
:::

## 开始评测

<Cards>
<Card title="运行首次评测" href="/zh-Hans/docs/jevalkit/quickstart/" icon="rocket">安装 JevalKit，下载数据和模型并运行评测。</Card>
<Card title="接入模型" href="/zh-Hans/docs/jevalkit/models/" icon="bot">配置模型的原生依赖。</Card>
<Card title="Benchmark 评分协议" href="/zh-Hans/docs/jevalkit/benchmarks/" icon="list-checks">阅读各基准的评分协议。</Card>
<Card title="排行榜" href="https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard" icon="trophy">查看完整评测及其结果清单。</Card>
</Cards>

## 添加集成

在 [Issue](https://github.com/Valen-Team/JevalKit/issues) 中提供模型或 Benchmark ID、作者发布链接，以及可用的最小使用示例。

[GitHub](https://github.com/Valen-Team/JevalKit) · [数据集](https://huggingface.co/datasets/Valen-Team/JevalKit_Datasets) · [排行榜](https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard)

