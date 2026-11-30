---
mdx:
  format: mdx
title: Transformers local inference
sidebar_label: Transformers inference
description: Load Valen from native Hugging Face weights in Python and answer SystemOne or Decisions questions on a CUDA GPU.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Local inference with Transformers

This route uses PyTorch and the native weights; no Valen SDK installation is needed. The model answers predicate, choice and score questions over text, images and video, and Valen-Decision-1.5 also answers [bbox questions](./bbox.md) with a box in an image.

:::tip[CPU, ONNX Runtime or the browser]
For CPU, ONNX Runtime or browser inference, use [ONNX & SDKs](./onnx.md); the SDKs run the Valen-Decision-1.5 ONNX bundles, including bbox questions.
:::

<Steps>

## Install dependencies

Use Python 3.10+ and a CUDA GPU supporting BF16. These commands create an isolated environment with Python 3.11:

<Tabs groupId="python-installer">
<TabItem value="uv" label="uv">

```bash
uv venv --python 3.11
source .venv/bin/activate
uv pip install torch torchvision transformers pillow av
```

</TabItem>
<TabItem value="pip" label="pip">

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install torch torchvision transformers pillow av
```

</TabItem>
</Tabs>

## Load a model

```python
import torch
from transformers import AutoModel

model = (
    AutoModel.from_pretrained(
        "Valen-Team/Valen-Decision-1.5-0.8B",
        trust_remote_code=True,
        dtype="auto",
        attn_implementation="sdpa",
    )
    .to("cuda")
    .eval()
)
torch.set_float32_matmul_precision("highest")
torch.backends.cudnn.allow_tf32 = False
```

Replace `0.8B` in the model ID with `2B`, `4B`, `9B` or `27B` to select another size. `dtype="auto"` preserves each model’s storage precision; the decision and grounding heads use FP32.

The first load downloads and caches native model weights. Once cached, add `local_files_only=True` to `AutoModel.from_pretrained(...)` to prevent downloads, or replace the model ID with a local model directory. Use native `Valen-Decision-1.5-*B` repositories here; load the `Valen-Decision-1.5-*B-ONNX` bundles through the [SDKs](./onnx.md).

## Minimal inference check

After loading the model, verify the path with one predicate question:

```python
result = model.predict({
    "input": "A cat is on the sofa.",
    "questions": [{"name": "cat", "type": "predicate", "instructions": "A cat is present."}],
}, execution="shared_state", temperature=1.0)
print(result["answers"][0]["probability"])
```

</Steps>

## Inputs and parameters

- `shared_state`: questions and candidates share one sequence.
- `question`: execute separate questions or branches.
- `temperature` defaults to `1.0`; a finite positive value scales candidate logits. A request-body value takes precedence over the keyword argument.
- Native Python inference reads local image/video paths; relative paths resolve against `media_root`, the working directory by default.
- The single-GPU HTTP plugins do not inherit every media capability of the native Python model; consult the [backend capability table](/cookbook/validation/#interface-and-media-capabilities).

## Next steps

<Cards>
<Card title="Local inference tutorial" href="/cookbook/local-inference/" icon="book-open">Complete text, image, direct-video and dual-protocol examples.</Card>
<Card title="Bbox questions" href="/docs/valen/bbox/" icon="zap">Ask where something is in an image and read the box.</Card>
<Card title="Serve over HTTP" href="/docs/valen/sglang/" icon="terminal">Run the same checkpoint behind SGLang or vLLM.</Card>
<Card title="Validation scope" href="/cookbook/validation/" icon="list-checks">What each backend was measured on and how fast it ran.</Card>
</Cards>

See also: [API](/docs/valen/api/) · [ONNX / SDK](/docs/valen/onnx/) · [vLLM](/docs/valen/vllm/)
