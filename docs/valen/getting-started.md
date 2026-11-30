---
title: "First call"
description: "Send one request to the hosted API and read the probability it returns; no local model or training environment is needed."
mdx:
  format: mdx
---

# First call without downloading weights

Valen scores supplied candidates for text, images and video. The hosted API serves Valen-Decision-1.5 0.8B, 2B and 4B as `valen-0.8b`, `valen-2b` and `valen-4b`; this page uses `valen-2b`. 9B and 27B run from [downloaded weights](./choosing.md).

:::note
Availability and quotas of the hosted API depend on the service. For authentication, limits and errors see [API](./api.md).
:::

<Steps>

## Send the request

The request asks one predicate question about a sentence: is a cat present?

```bash
curl https://api.valen-team.workers.dev/v1/decisions \
  -H 'Content-Type: application/json' \
  -d '{"model":"valen-2b","input":"A cat is on the sofa.","questions":[{"name":"cat","type":"predicate","instructions":"A cat is present."}]}'
```

## Read the response

A successful request returns HTTP 200 with a JSON body. This is the response to the request above, with the documented fields kept:

```json title="Response (abridged)"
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

Read `answers[0].probability` as the model's probability of the statement. Answers come back in request order and echo each question's `name`; `model` names the model that answered. The full body may also include `model_id`, `revision`, `internal_usage`, `timing` and `images`. Confirm available model IDs through [model listing](./api/list-models.md).

## Pick the next step

Local model downloads are optional and can be large. Continue with one of these:

<Cards>
<Card title="Choose a version" href="/docs/valen/choosing/" icon="scale">Choose size, format and backend for your device and task.</Card>
<Card title="Use probabilities" href="/docs/valen/probabilities/" icon="chart-column">Choose thresholds on held-out data and send the uncertain middle to review.</Card>
<Card title="Cookbook" href="/cookbook/" icon="book-open">Follow a complete workflow from input to business output.</Card>
<Card title="API calls" href="/docs/valen/api/" icon="file-text">Protocols, base URLs, API keys and the model list.</Card>
</Cards>

</Steps>
