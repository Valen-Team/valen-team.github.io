---
title: "第一次调用"
description: "向托管 API 发一次请求并读取返回的概率，无需本地权重或训练环境。"
mdx:
  format: mdx
---

# 无需下载模型的第一次调用

Valen 对给定候选进行打分，适用于文本、图片和视频。托管 API 以 `valen-0.8b`、`valen-2b`、`valen-4b` 提供 Valen-Decision-1.5 0.8B、2B 和 4B；本页使用 `valen-2b`。9B 和 27B 通过[下载权重](./choosing.md)运行。

:::note
托管 API 的可用性与配额由服务决定。认证、限制和错误见 [API](./api.md)。
:::

<Steps>

## 发送请求

这个请求对一句话提一个 predicate 问题：是否有猫？

```bash
curl https://api.valen-team.workers.dev/v1/decisions \
  -H 'Content-Type: application/json' \
  -d '{"model":"valen-2b","input":"A cat is on the sofa.","questions":[{"name":"cat","type":"predicate","instructions":"A cat is present."}]}'
```

## 读取响应

请求成功时返回 HTTP 200 和 JSON 响应体。下面是上述请求的实际响应，只保留了文档列出的字段：

```json title="响应（节选）"
{
  "answers": [
    {
      "type": "predicate",
      "name": "cat",
      "probability": 0.9985074832569883
    }
  ],
  "model": "Valen-Decision-1.5-2B",
  "usage": {
    "input_tokens": 73,
    "output_tokens": 0
  }
}
```

读取 `answers[0].probability`，它是模型对该陈述的概率。回答按请求顺序返回，并回显每个问题的 `name`；`model` 是实际作答的模型。完整响应还可能包含 `model_id`、`revision`、`internal_usage`、`timing` 和 `images`。[模型列表](./api/list-models.md)可确认当前可用的模型 ID。

## 选择下一步

本地权重是可选路径，下载体积可能较大。可以从以下任一方向继续：

<Cards>
<Card title="版本选择" href="/zh-Hans/docs/valen/choosing/" icon="scale">按设备和任务选择尺寸、格式和后端。</Card>
<Card title="如何使用概率" href="/zh-Hans/docs/valen/probabilities/" icon="chart-column">在留出数据上选定阈值，把不确定的中间区间交给人工复核。</Card>
<Card title="Cookbook" href="/zh-Hans/cookbook/" icon="book-open">完整的工作流，从输入到业务结果。</Card>
<Card title="API 调用" href="/zh-Hans/docs/valen/api/" icon="file-text">协议、Base URL、API key 与模型列表。</Card>
</Cards>

</Steps>
