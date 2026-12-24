---
mdx:
  format: mdx
title: vLLM 插件部署
sidebar_label: vLLM 插件
description: "在官方 vLLM 0.33.0 镜像（或使用 main 源码适配 vLLM 0.35.0+）中安装 Valen 插件，用一张 GPU 提供 SystemOne 和 Decisions 服务。"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 使用 vLLM 插件部署

已经在用 vLLM 时选这条路线：插件直接装进官方环境。想用一个预先构建好的容器，见[镜像部署](./vllm-image.md)。

:::info[开始之前]
- Linux x86-64、NVIDIA GPU和兼容的 CUDA 驱动。
- 安装了 NVIDIA Container Toolkit 的 Docker。已有 vLLM Python 环境时，也可以直接在该环境中安装插件。
- 用于构建部署包的 [Valen 源码](https://github.com/Valen-Team/Valen)，以及一个完整模型目录，例如 Valen-Decision-1.5-2B。
:::

<Steps>

## 构建部署包

在 Valen 仓库根目录构建 wheel 和部署包，再将 `serving-kit/vllm/` 与完整模型目录复制到 GPU 服务器。

```bash
python -m pip install build
python -m build --wheel serving/vllm
python serving/vllm/build_kit.py \
  serving/vllm/dist/valen_vllm-0.1.0.dev2-py3-none-any.whl \
  ./serving-kit/vllm
```

## 准备运行环境

启动官方 vLLM 0.33.0 镜像，并挂载部署包和模型目录（已有 vLLM 0.35.0+ 环境可从 `Valen` `main` 构建插件安装）。替换两处宿主机路径：

```bash
docker run --rm -it --gpus device=0 --ipc=host \
  -p 127.0.0.1:8000:8000 \
  -v /absolute/path/to/serving-kit/vllm:/opt/valen-kit:ro \
  -v /absolute/path/to/Valen-Decision-1.5-2B:/models/Valen-Decision-1.5-2B:ro \
  --entrypoint bash \
  docker.io/vllm/vllm-openai:v0.33.0
```

容器内的 `/opt/valen-kit` 和 `/models/Valen-Decision-1.5-2B` 对应这两个挂载目录。使用已有 Python 环境时，将下一步中的路径替换为实际目录。

## 安装并启动

在容器内安装插件并启动服务：

```bash
bash /opt/valen-kit/install.sh
MODEL=/models/Valen-Decision-1.5-2B MODEL_NAME=valen HOST=0.0.0.0 \
  CUDA_VISIBLE_DEVICES=0 bash /opt/valen-kit/serve.sh
```

| 参数 | 示例 | 用途 |
| --- | --- | --- |
| `MODEL` | `/models/Valen-Decision-1.5-2B` | 完整模型目录 |
| `MODEL_NAME` | `valen` | 请求中的模型名 |
| `HOST` / `PORT` | `0.0.0.0` / `8000` | 容器内监听地址与端口 |

服务启动后，从宿主机访问 `http://127.0.0.1:8000`。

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
