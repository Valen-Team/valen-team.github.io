---
mdx:
  format: mdx
title: vLLM 镜像部署
sidebar_label: vLLM 镜像
description: "构建一个包含 vLLM 运行时和 Valen 插件的 Docker 镜像，用一张 GPU 提供 HTTP 服务。"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 使用 vLLM 镜像部署

镜像基于官方 vLLM 0.33.0 运行环境（`vllm/vllm-openai:v0.33.0`）构建，包含服务运行环境，模型权重在首次启动时下载。想把插件装进已有的 vLLM 环境，见[插件部署](./vllm-plugin.md)。

:::info[开始之前]
- Linux x86-64、NVIDIA GPU和兼容的 CUDA 驱动。
- 安装了 Buildx 和 NVIDIA Container Toolkit 的 Docker。
- 用于构建镜像的 [Valen 源码](https://github.com/Valen-Team/Valen)。
:::

<Steps>

## 构建镜像

在 Valen 仓库根目录构建 `valen-vllm:0.1.0-dev2`：

```bash
docker buildx build --platform linux/amd64 --load \
  -t valen-vllm:0.1.0-dev2 \
  -f serving/vllm/docker/Dockerfile .
```

## 启动服务

启动容器后等待模型加载完成。示例将 Hugging Face 缓存挂载到宿主机，后续启动可复用权重。

```bash
docker run --rm --gpus device=0 --ipc=host \
  -p 127.0.0.1:8000:8000 \
  -v "$HOME/.cache/huggingface:/root/.cache/huggingface" \
  valen-vllm:0.1.0-dev2 \
  --model-path Valen-Team/Valen-Decision-1.5-2B \
  --served-model-name valen \
  --host 0.0.0.0 --port 8000
```

| 参数 | 默认示例 | 用途 |
| --- | --- | --- |
| `--model-path` | `Valen-Team/Valen-Decision-1.5-2B` | Hub 模型名或完整模型目录 |
| `--served-model-name` | `valen` | 请求中的模型名 |
| 端口映射 | `127.0.0.1:8000:8000` | 从本机访问服务 |

## 发送请求

选择 SystemOne 或 Decisions 发送文本请求：

| 协议 | 请求结构 | 示例中的命题概率 |
| --- | --- | --- |
| SystemOne | `state` + 按 ID 索引的 `questions` | `answers.on_sofa.noul` |
| Decisions | `input` + 问题列表 | `answers[0].probability` |

请求中的 `model` 必须与启动时配置的模型名一致。`temperature` 默认为 `1.0`，必须是大于零的有限数值。

<Tabs groupId="inference-protocol">
<TabItem value="decisions" label="Decisions" default>

```bash
curl http://127.0.0.1:8000/v1/decisions \
  -H 'Content-Type: application/json' \
  -d '{
  "model": "valen",
  "input": "A cat is on the sofa.",
  "questions": [
    {
      "name": "on_sofa",
      "type": "predicate",
      "instructions": "The cat is on the sofa."
    }
  ],
  "temperature": 1
}'
```

</TabItem>
<TabItem value="systemone" label="SystemOne">

```bash
curl http://127.0.0.1:8000/v1/systemone \
  -H 'Content-Type: application/json' \
  -d '{
  "model": "valen",
  "state": "A cat is on the sofa.",
  "questions": {
    "on_sofa": {
      "type": "noul",
      "instructions": "The cat is on the sofa."
    }
  },
  "temperature": 1
}'
```

</TabItem>
</Tabs>

## 发送图片请求

在客户端运行 `python -m pip install requests`，将示例中的 `cat.jpg` 替换为本地 PNG、JPEG 或 WebP 图片。Python 示例会读取图片，按文件名识别 MIME 类型，并编码为 data URL。

SystemOne 使用 `state.messages` 中的 `image_url` 内容块；Decisions 使用 `input` 中的 `input_image` 内容块。请求中的模型名均为 `valen`。

<Tabs groupId="inference-protocol">
<TabItem value="decisions" label="Decisions" default>

```python
import base64
import mimetypes
from pathlib import Path

import requests

image_path = Path("cat.jpg")
mime_type = mimetypes.guess_type(image_path.name)[0]
image_b64 = base64.b64encode(image_path.read_bytes()).decode("ascii")
image_url = f"data:{mime_type};base64,{image_b64}"

response = requests.post(
    "http://127.0.0.1:8000/v1/decisions",
    json={
        "model": "valen",
        "input": [
            {
                "role": "user",
                "content": [
                    {
                        "type": "input_image",
                        "image_url": image_url
                    },
                    {
                        "type": "input_text",
                        "text": "Inspect this image."
                    }
                ]
            }
        ],
        "questions": [
            {
                "name": "animal",
                "type": "choice",
                "instructions": "Which animal is visible?",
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
        ],
        "temperature": 1
    },
    timeout=120,
)
response.raise_for_status()
print(response.json()["answers"])
```

</TabItem>
<TabItem value="systemone" label="SystemOne">

```python
import base64
import mimetypes
from pathlib import Path

import requests

image_path = Path("cat.jpg")
mime_type = mimetypes.guess_type(image_path.name)[0]
image_b64 = base64.b64encode(image_path.read_bytes()).decode("ascii")
image_url = f"data:{mime_type};base64,{image_b64}"

response = requests.post(
    "http://127.0.0.1:8000/v1/systemone",
    json={
        "model": "valen",
        "state": {
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": image_url
                            }
                        },
                        {
                            "type": "text",
                            "text": "Inspect this image."
                        }
                    ]
                }
            ]
        },
        "questions": {
            "animal": {
                "type": "choice",
                "instructions": "Which animal is visible?",
                "criteria": {
                    "cat": "A cat",
                    "dog": "A dog"
                }
            }
        },
        "temperature": 1
    },
    timeout=120,
)
response.raise_for_status()
print(response.json()["answers"])
```

</TabItem>
</Tabs>

</Steps>

## 支持范围

- **检查点：** 完整 Valen Qwen3.5 Mixer 检查点，`shared_state` 执行，单 GPU，TP=PP=1。
- **输入长度：** 默认最大 8192，可通过 `--max-model-len` 调整。
- **问题类型：** 支持文本和图片的判断、选择与评分：Choice 为 1–255 个候选，Score 为 2–255 个有序等级。Valen-Decision-1.5 检查点还支持 bbox 定位题，在一张输入图片中定位所描述的对象。
- **图片：** 每个请求最多 16 张，每张编码后不超过 24 MiB、3200 万像素。
- **视频：** 先提取画面帧，再作为图片输入。
- **与原生模型一致：** 在 Valen-Decision-1.5 0.8B 和 2B 上，服务返回的结果与原生模型的差异不超过 0.02。
- **Prefill 内核：** 启动脚本默认设置 `--gdn-prefill-backend triton`，该 GDN prefill 内核与原生模型一致，结果不随批次组成变化。

问题与答案结构见 [SystemOne](./api/systemone.md) 和 [Decisions](./api/decisions.md)。

## 下一步

<Cards>
<Card title="Decisions API" href="/zh-Hans/docs/valen/api/decisions/" icon="file-text">请求使用 input 和问题列表时的问题与答案字段。</Card>
<Card title="System One API" href="/zh-Hans/docs/valen/api/systemone/" icon="file-text">请求使用 state 和按 ID 索引的问题时的问题与答案字段。</Card>
<Card title="Bbox 问题" href="/zh-Hans/docs/valen/bbox/" icon="zap">在图片中定位所描述的对象并返回边框。</Card>
<Card title="使用概率" href="/zh-Hans/docs/valen/probabilities/" icon="chart-column">把服务返回的概率变成阈值和人工复核规则。</Card>
</Cards>
