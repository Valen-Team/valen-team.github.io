---
mdx:
  format: mdx
title: Decisions
sidebar_label: POST Decisions
description: "Request and response reference for POST /v1/decisions: a list of questions over one shared input."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RequestExample from '@site/src/components/modern/RequestExample';

# Decisions

Send text or images to the hosted API and ask predicate, choice, score, or bbox questions. The API returns results and associated probabilities for each question, and a box for each [bbox question](../bbox.md). For video, extract frames first and submit them as image inputs.

```text
POST /v1/decisions
```

[Base URLs and authentication](../api.md)

## Quick request

Install `requests` in the client environment to run the Python example, or switch to cURL.

<RequestExample protocol="decisions" />

## Headers

| Field | Description |
|---|---|
| `Content-Type` | Required: `application/json` |
| `Origin` | Browsers send this automatically; the free API accepts any origin. Non-browser clients may omit it. |
| `Authorization` | Required on the keyed endpoint: `Bearer $VALEN_API_KEY` |

## Body

| Field | Type | Required | Description |
|---|---|---|---|
| `model` | string | Yes | Hosted model ID, such as `valen-2b`; see [List Models](./list-models.md). |
| `input` | string / messages[] | Yes | Shared evidence for all questions. |
| `questions` | object[] | Yes | Question list; each item has `name`, `type`, and `instructions`. |
| `temperature` | number | No | Valen calibration extension; finite and positive, defaults to `1.0`. |

Instructions must be nonempty text. The upstream API validates requests.

## Question types

<Tabs groupId="decisions-question-type">
<TabItem value="predicate" label="predicate" default>

Return the probability, from 0 to 1, that a condition holds.

Request:

```json
{
  "model": "valen-2b",
  "temperature": 1.0,
  "input": "A cat is on the sofa.",
  "questions": [
    {
      "name": "q0",
      "type": "predicate",
      "instructions": "The cat is on the sofa."
    }
  ]
}
```

Example answer:

```json
{
  "answers": [
    {
      "type": "predicate",
      "name": "q0",
      "probability": 0.98
    }
  ]
}
```

</TabItem>
<TabItem value="choice" label="choice">

Select a candidate value and return the candidate distribution.

Request:

```json
{
  "model": "valen-2b",
  "temperature": 1.0,
  "input": "A cat is on the sofa.",
  "questions": [
    {
      "name": "q0",
      "type": "choice",
      "instructions": "Which animal is present?",
      "choices": [
        {
          "value": "cat",
          "description": "A cat"
        },
        {
          "value": "dog",
          "description": "A dog"
        }
      ]
    }
  ]
}
```

Example answer:

```json
{
  "answers": [
    {
      "type": "choice",
      "name": "q0",
      "choice": "cat",
      "probabilities": [
        {
          "value": "cat",
          "probability": 0.9
        },
        {
          "value": "dog",
          "probability": 0.1
        }
      ],
      "confidence": 0.8
    }
  ]
}
```

</TabItem>
<TabItem value="score" label="score">

Rate against ordered levels. `score` is the probability-weighted average of zero-based level indices; three levels span 0–2.

Request:

```json
{
  "model": "valen-2b",
  "temperature": 1.0,
  "input": "A cat is on the sofa.",
  "questions": [
    {
      "name": "q0",
      "type": "score",
      "instructions": "How clearly is the animal identified?",
      "levels": [
        {
          "label": "0",
          "description": "Unclear"
        },
        {
          "label": "1",
          "description": "Partially clear"
        },
        {
          "label": "2",
          "description": "Clear"
        }
      ]
    }
  ]
}
```

Example answer:

```json
{
  "answers": [
    {
      "type": "score",
      "name": "q0",
      "score": 1.5,
      "probabilities": [
        {
          "label": "0",
          "value": 0,
          "probability": 0.1
        },
        {
          "label": "1",
          "value": 1,
          "probability": 0.3
        },
        {
          "label": "2",
          "value": 2,
          "probability": 0.6
        }
      ],
      "confidence": 0.25
    }
  ]
}
```

</TabItem>
<TabItem value="bbox" label="bbox">

Locate what the instructions describe in the request image. Send the image as in [Images](#images). `image` is the zero-based index of the image to search and defaults to `0`. A bbox question has no candidates and can sit next to the other question types in one request.

Request:

```json
{
  "model": "valen-2b",
  "input": [
    {
      "role": "user",
      "content": [
        {
          "type": "input_image",
          "image_url": "data:image/jpeg;base64,..."
        }
      ]
    }
  ],
  "questions": [
    {
      "name": "mug",
      "type": "bbox",
      "instructions": "The blue mug.",
      "image": 0
    }
  ]
}
```

Answer from `valen-2b` for the [example image](https://valen-team.github.io/cookbook/code/media/mug-counter.jpg):

```json
{
  "answers": [
    {
      "type": "bbox",
      "name": "mug",
      "bbox": [0.2846, 0.2767, 0.8271, 0.7705],
      "point": [0.5558, 0.5236],
      "confidence": 0.8549
    }
  ]
}
```

`bbox` is `[x1, y1, x2, y2]` and `point` is `[x, y]`, normalized to 0–1 against the image width and height. Fields are described in [bbox questions](../bbox.md).

</TabItem>
</Tabs>

## Response

Successful requests return HTTP 200 with a JSON response body.

| Field | Type | Description |
|---|---|---|
| `model` | string | Model that answered the request, such as `Valen-Decision-1.5-2B`. |
| `answers` | object[] | Answers in request order, echoing each question name. |
| `usage` | object | `input_tokens` and `output_tokens`. |

`confidence` is separate from the maximum candidate probability. Responses may also include `model_id`, `revision`, `internal_usage`, `timing`, and `images`.

## Images

This example encodes a local PNG, JPEG, or WebP image and sends the request. Replace `image.png` with your file; its MIME type is inferred from the filename. Images are sent as `input_image` content parts.

<RequestExample protocol="decisions" image />

## Limits

The hosted endpoints accept, per request:

| Item | Limit |
| --- | --- |
| Images | 1 |
| Questions | 8 |
| Candidates per question | 16 |
| Characters per candidate description | 300 |
| Characters of instructions | 2,000 |
| Characters of text input | 4,000 |

A request over a limit returns HTTP 400 with the limit in `detail`. For video, send one frame per request and combine the answers in code; for more questions, send another request with the same evidence. Local deployments set their own limits, for example `VALEN_MAX_IMAGES`.

## Errors

| Status | Description |
|---|---|
| `400` | Request rejected: the body is not JSON, a field is missing or invalid, or a [limit](#limits) is exceeded. `detail` names the field or limit, for example `questions.0.predicate.instructions: Field required`. |
| `403` | The model ID is not available with this credential, for example an unknown ID; `detail` reads `model is not allowed for this credential`. |
| `429` | Rate limit exceeded; retry later. |

Protocol reference: [OpenAI Decisions](https://developers.openai.com/api/docs/guides/decisions).
