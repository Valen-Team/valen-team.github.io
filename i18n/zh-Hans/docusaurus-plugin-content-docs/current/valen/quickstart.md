---
mdx:
  format: mdx
title: Transformers 本地推理
sidebar_label: Transformers 推理
description: 在 Python 中用原生 Hugging Face 权重加载 Valen，在 CUDA GPU 上回答 SystemOne 或 Decisions 问题。
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 使用 Transformers 在本地推理

这条路线使用 PyTorch 与原生权重，不需要安装 Valen SDK。模型可以对文本、图片和视频进行判断、选择与评分，Valen-Decision-1.5 还能回答 [bbox 问题](./bbox.md)，返回图片中的边界框。

:::tip[CPU、ONNX Runtime 或浏览器]
需要 CPU、ONNX Runtime 或浏览器推理时，请阅读 [ONNX 与 SDK](./onnx.md)；SDK 运行 Valen-Decision-1.5 ONNX 模型包，包括 bbox 问题。
:::

<Steps>

## 安装依赖

使用 Python 3.10+ 和支持 BF16 的 CUDA GPU。下面的命令用 Python 3.11 创建独立环境：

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

## 加载模型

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

将模型名中的 `0.8B` 替换为 `2B`、`4B`、`9B` 或 `27B`，可以切换规模。`dtype="auto"` 保留各模型的存储精度，决策头和定位头使用 FP32。

首次加载会下载并缓存原生模型权重。已有缓存后，在 `AutoModel.from_pretrained(...)` 中加入 `local_files_only=True` 可禁止下载；也可以将模型 ID 换成本地模型目录。请使用原生 `Valen-Decision-1.5-*B` 仓库，`Valen-Decision-1.5-*B-ONNX` 模型包由 [SDK](./onnx.md) 加载。

## 最短调用

模型加载后，用一个判断题检查推理通路：

```python
result = model.predict({
    "input": "A cat is on the sofa.",
    "questions": [{"name": "cat", "type": "predicate", "instructions": "A cat is present."}],
}, execution="shared_state", temperature=1.0)
print(result["answers"][0]["probability"])
```

</Steps>

## 输入与参数

- `shared_state`：问题与候选共享一个序列。
- `question`：分别执行问题或分支。
- `temperature` 默认 `1.0`，须为有限正数，用于缩放候选 logits；请求体中的值优先于关键字参数。
- 原版模型可读取本地图片/视频路径；相对路径基于 `media_root`，默认为当前目录。
- 单 GPU HTTP 插件的图片与视频能力不等同于原版 Python 模型，见[后端能力表](/zh-Hans/cookbook/validation/#协议与媒体能力)。

## 下一步

<Cards>
<Card title="本地推理教程" href="/zh-Hans/cookbook/local-inference/" icon="book-open">完整的文本、图片、直接视频与双协议示例。</Card>
<Card title="Bbox 问题" href="/zh-Hans/docs/valen/bbox/" icon="zap">询问某样东西在图片中的位置并读取边框。</Card>
<Card title="HTTP 服务部署" href="/zh-Hans/docs/valen/sglang/" icon="terminal">用 SGLang 或 vLLM 部署同一个检查点。</Card>
<Card title="验证范围" href="/zh-Hans/cookbook/validation/" icon="list-checks">各个后端的测量范围与实测速度。</Card>
</Cards>

另见：[API](/zh-Hans/docs/valen/api/) · [ONNX / SDK](/zh-Hans/docs/valen/onnx/) · [vLLM](/zh-Hans/docs/valen/vllm/)
