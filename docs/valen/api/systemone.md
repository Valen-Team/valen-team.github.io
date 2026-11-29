---
mdx:
  format: mdx
title: System One
sidebar_label: POST System One
description: "Request and response reference for POST /v1/systemone: questions keyed by ID over one shared state."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RequestExample from '@site/src/components/modern/RequestExample';

# System One

Send text or images to the hosted API and ask predicate, choice, score, or bbox questions. The API returns results and associated probabilities for each question, and a box for each [bbox question](../bbox.md). For video, extract frames first and submit them as image inputs.

```text
POST /v1/systemone
```

[Base URLs and authentication](../api.md)

## Quick request

Install `requests` in the client environment to run the Python example, or switch to cURL.

<RequestExample protocol="systemone" />

## Headers

| Field | Description |
|---|---|
| `Content-Type` | Required: `application/json` |
| `Origin` | Browsers send this automatically; the free API accepts any origin. Non-browser clients may omit it. |
| `Authorization` | Required on the keyed endpoint: `Bearer $VALEN_API_KEY` |
| `TypeSafe-Danger-Zone-Images` | Required for images: `true` |

## Body

| Field | Type | Required | Description |
|---|---|---|---|
| `model` | string | Yes | Hosted model ID, such as `valen-2b`; see [List Models](./list-models.md). |
| `state` | string / object | Yes | Shared evidence for all questions: text, or a JSON object with named fields that questions can reference by path, such as `message`. |
| `questions` | object | Yes | Questions keyed by ID. |
| `temperature` | number | No | Valen calibration extension; finite and positive, defaults to `1.0`. |
| `assets` | object | No | Image assets keyed by reference; see Images below. |

Instructions must be nonempty text. The upstream API validates requests.

## Question types

<Tabs groupId="systemone-question-type">
<TabItem value="noul" label="noul" default>

Return the probability, from 0 to 1, that a condition holds. Optional `criteria` describes both cases concretely: `{"true": "...", "false": "..."}`.

Request:

```json
{
  "model": "valen-2b",
  "temperature": 1.0,
  "state": "A cat is on the sofa.",
  "questions": {
    "q0": {
      "type": "noul",
      "instructions": "The cat is on the sofa.",
      "criteria": {
        "true": "A cat is sitting or lying on the sofa",
        "false": "The sofa is empty, or the cat is somewhere else"
      }
    }
  }
}
```

Example answer:

```json
{
  "answers": {
    "q0": {
      "type": "noul",
      "noul": 0.98
    }
  }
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
  "state": "A cat is on the sofa.",
  "questions": {
    "q0": {
      "type": "choice",
      "instructions": "Which animal is present?",
      "criteria": {
        "cat": "A cat",
        "dog": "A dog"
      }
    }
  }
}
```

Example answer:

```json
{
  "answers": {
    "q0": {
      "type": "choice",
      "choice": "cat",
      "probabilities": {
        "cat": 0.9,
        "dog": 0.1
      },
      "confidence": 0.8
    }
  }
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
  "state": "A cat is on the sofa.",
  "questions": {
    "q0": {
      "type": "score",
      "instructions": "How clearly is the animal identified?",
      "criteria": [
        "Unclear",
        "Partially clear",
        "Clear"
      ]
    }
  }
}
```

Example answer:

```json
{
  "answers": {
    "q0": {
      "type": "score",
      "score": 1.5,
      "probabilities": {
        "0": 0.1,
        "1": 0.3,
        "2": 0.6
      },
      "legend": {
        "0": "Unclear",
        "1": "Partially clear",
        "2": "Clear"
      },
      "confidence": 0.25
    }
  }
}
```

</TabItem>
<TabItem value="bbox" label="bbox">

Locate what the instructions describe in the request image. Provide the image through `assets` as in [Images](#images). `image` is the zero-based index of the image to search and defaults to `0`. A bbox question has no `criteria` and can sit next to the other question types in one request.

Request:

```json
{
  "model": "valen-2b",
  "state": "Answer using only the visible image.\nvalen-example-photo",
  "assets": {
    "valen-example-photo": {
      "type": "image",
      "format": "jpeg",
      "data_base64": "..."
    }
  },
  "questions": {
    "mug": {
      "type": "bbox",
      "instructions": "The blue mug.",
      "image": 0
    }
  }
}
```

Answer from `valen-2b` for the [example image](https://valen-team.github.io/cookbook/code/media/mug-counter.jpg):

```json
{
  "answers": {
    "mug": {
      "type": "bbox",
      "bbox": [0.294, 0.3206, 0.8645, 0.808],
      "point": [0.5793, 0.5643],
      "confidence": 0.907
    }
  }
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
| `answers` | object | Answers keyed by question ID. |
| `usage` | object | `input_tokens` and `output_tokens`. |

`confidence` is separate from the maximum candidate probability. Responses may also include `model_id`, `revision`, `internal_usage`, `timing`, and `images`.

## Images

This example encodes a local PNG, JPEG, or WebP image and sends the request. Replace `image.png` with your file; its MIME type is inferred from the filename. Images are provided through `assets` and referenced in `state`.

<RequestExample protocol="systemone" image />

## Limits

The hosted endpoints accept, per request:

| Item | Limit |
| --- | --- |
| Images | 1 |
| Questions | 8 |
| Candidates per question | 16 |
| Characters per candidate description | 300 |
| Characters of instructions | 2,000 |
| Characters of state | 4,000; 32,000 with the `TypeSafe-Danger-Zone-Long-Context: true` header |

A request over a limit returns HTTP 400 with the limit in `detail`. For video, send one frame per request and combine the answers in code; for more questions, send another request with the same evidence. Local deployments set their own limits, for example `VALEN_MAX_IMAGES`.

## Errors

| Status | Description |
|---|---|
| `400` | Request rejected: the body is not JSON, a value fails a check such as nonempty `instructions`, or a [limit](#limits) is exceeded. `detail` names the problem. |
| `403` | The model ID is not available with this credential, for example an unknown ID; `detail` reads `model is not allowed for this credential`. |
| `422` | Upstream field validation failed; `detail` is an error list. |
| `429` | Rate limit exceeded; retry later. |

Protocol reference: [TypeSafe System One](https://docs.typesafe.ai/api/system-one).
