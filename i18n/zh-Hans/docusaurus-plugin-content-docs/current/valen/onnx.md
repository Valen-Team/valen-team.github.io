---
title: ONNX 推理与 SDK
sidebar_label: ONNX 与 SDK
description: 通过 Python、Node.js、浏览器 WebGPU 或原生 C++ 文本集成运行 Valen。
mdx:
  format: mdx
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ONNX 推理与 SDK

SDK 通过 ONNX Runtime 把 Valen 决策接入你自己的应用。它们使用已发布的 Valen ONNX 组件，包含训练后的视觉主干、决策头和 Valen-Decision-1.5 的定位头，本地推理无需安装 PyTorch 或 Transformers。ONNX 是模型的运行格式，SDK 负责加载模型、处理输入并返回结果；使用已发布模型时无需自己导出。

| 接入方式 | 本地推理 | 仓库 |
| --- | --- | --- |
| Python | CPU 或 NVIDIA CUDA 上的文本、图片与视频；本地 HTTP 服务及同步/异步 HTTP 客户端 | [Python SDK](https://github.com/Valen-Team/valen-sdk-python) |
| JavaScript / TypeScript | Node.js CPU 或浏览器 WebGPU 上的文本、图片与视频；HTTP 客户端 | [JavaScript SDK](https://github.com/Valen-Team/valen-sdk-js) |
| C++ | SystemOne 文本、FP32 CPU、每个进程处理一次请求 | [C++ 文本集成](https://github.com/Valen-Team/valen-sdk-cpp) |

Python SDK 0.5.1 已发布到 [PyPI](https://pypi.org/project/valen-sdk/0.5.1/)；JavaScript SDK 0.4.0 已发布到 [npm，包名 @valen-team/sdk](https://www.npmjs.com/package/@valen-team/sdk/v/0.4.0)：`npm install @valen-team/sdk@0.4.0`。本页示例运行 Valen-Decision-1.5 ONNX 模型包：[0.8B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-ONNX) · [2B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-ONNX) · [4B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-ONNX) · [9B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-ONNX) · [27B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-ONNX)。这两个版本 SDK 的 `Valen.local(...)` 会构建这些模型使用的分块注意力掩码，本地结果与原生模型一致。同一版本的 SDK 也运行 Valen-Decision-1.0 ONNX 模型包。

:::tip[选哪条路径？]
Transformers 与 ONNX 是两条独立的推理路径，按自己的运行环境选择一条即可。原生 Python 模型使用 [Transformers](./quickstart.md)。两条路径均支持 SystemOne 和 Decisions；C++ 当前提供 SystemOne 文本集成示例。首次体验与格式选择见[版本选择](./choosing.md)。
:::

## Python CPU 快速开始

第一次在本地体验时，在 CPU 上选择 0.8B、`fp32` 和 Decisions 协议。需要 Python 3.11+ 和 Git。

<Steps>

### 安装 SDK

在新终端中克隆已发布标签的 Python SDK，并安装 ONNX 依赖：

<Tabs groupId="python-installer">
<TabItem value="uv" label="uv">

```bash
git clone --branch v0.5.1 --depth 1 https://github.com/Valen-Team/valen-sdk-python.git
cd valen-sdk-python
uv venv --python 3.11
source .venv/bin/activate
uv pip install ".[onnx]"
```

</TabItem>
<TabItem value="pip" label="pip">

```bash
git clone --branch v0.5.1 --depth 1 https://github.com/Valen-Team/valen-sdk-python.git
cd valen-sdk-python
python3 -m venv .venv
source .venv/bin/activate
python -m pip install ".[onnx]"
```

</TabItem>
</Tabs>

### 运行示例

```console
$ python examples/local_decisions.py
Intent: address
Address change probability: 0.999
Explicitness score (0–2): 1.994
```

脚本对一条修改地址的消息提出一道选择题、一道判断题和一道评分题。上面的输出来自 macOS ARM 上的 CPU 运行。

首次使用会下载并缓存所选模型组件。Python SDK 会下载所选变体的完整文件，包含视觉权重；0.8B FP32 约为 3.518 GB。Node 的纯文本请求仅下载需要的组件。离线使用时可指定本地目录或已有缓存。

### 在自己的代码中调用

使用 Valen-Decision-1.5 的最短通路检查（`examples/` 中的脚本使用同一个 0.8B 模型包）：

```python
from valen_sdk import Valen

with Valen.local("Valen-Team/Valen-Decision-1.5-0.8B-ONNX", variant="fp32") as client:
    result = client.decisions(input="A cat is on the sofa.", questions=[
        {"name": "cat", "type": "predicate", "instructions": "A cat is present."},
    ])
    print(result.by_name("cat").probability)
```

它输出判断题的概率，在同一次运行中为 `0.9956035411822464`。

</Steps>

完整工单分流、图片筛选、视频标注与真实输出只在[官网 Cookbook](https://valen-team.github.io/zh-Hans/cookbook/)维护。本页维护安装、后端选项和最短调用。`Valen.local` 是 ONNX 路径；GGUF 服务须通过 `Valen.remote` 接入。

## 模型与变体

| 模型 | `fp32` · CPU | `q8-mlp` · CPU | `cuda-fp16` · Python CUDA | `web-portable` · 浏览器 |
| --- | --- | --- | --- | --- |
| [Valen-Decision-1.5 0.8B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-0.8B-ONNX) | 3.518 GB | 2.758 GB | 2.013 GB | 2.456 GB |
| [Valen-Decision-1.5 2B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-2B-ONNX) | 8.969 GB | 6.364 GB | 5.205 GB | — |
| [Valen-Decision-1.5 4B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-4B-ONNX) | 18.278 GB | 11.766 GB | 9.866 GB | — |
| [Valen-Decision-1.5 9B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-9B-ONNX) | 33.706 GB | 19.814 GB | 17.832 GB | — |
| [Valen-Decision-1.5 27B](https://huggingface.co/Valen-Team/Valen-Decision-1.5-27B-ONNX) | 104.487 GB | 55.288 GB | 53.237 GB | — |

表中为十进制 GB 下载体积，包含视觉组件，不是运行时内存需求。

每个模型包包含 `valen_onnx.json` 清单以及 `embedding`、`vision`、`decision`、`grounding` 四张图：与 Valen-Decision-1.0 模型包结构相同，另有回答 [bbox 问题](#bbox-问题)的 grounding 图。CPU 建议从 `fp32` 开始。`q8-mlp` 将主干 MLP 权重量化为 8 位，决策头、定位头和视觉图保持 FP32。`cuda-fp16` 通过 Python SDK 在 NVIDIA GPU 上以 FP16 运行主干和嵌入，视觉图、决策头和定位头保持 FP32。`web-portable` 是供 JavaScript SDK 在浏览器 WebGPU 中运行的 0.8B 图，使用相同的 Valen 权重。四个变体都能回答 bbox 问题。

每个模型包附带 `validation.json`。0.8B 在 CPU 上与原生 PyTorch 模型对比，覆盖 13 个 Cookbook 应用（216 个对比值）：

| 变体 | 决策一致率 | 概率平均绝对差 | 最大差 |
| --- | --- | --- | --- |
| `fp32` | 完全一致 | 4.5e-5 | 0.0032 |
| `q8-mlp` | 98.4% | 0.0020 | 0.028 |

单次请求中，0.8B、2B、4B 和 9B 的 `fp32` 与原生模型的差异约为 1e-5。

`cuda-fp16` 与 `web-portable` 在一个文本请求（predicate、choice、score）、一个图片请求和一个 bbox 请求上与原生 FP32 模型对比，每个模型 44 个对比值，决策全部一致：

| 变体 | 设备 | 最大概率差 | bbox 坐标最大差 |
| --- | --- | --- | --- |
| `cuda-fp16` 0.8B | NVIDIA GPU | 0.00032 | 0.0002 |
| `cuda-fp16` 2B | NVIDIA GPU | 0.0010 | 0.0002 |
| `cuda-fp16` 4B | NVIDIA GPU | 0.00023 | 0.0002 |
| `cuda-fp16` 9B | NVIDIA GPU | 0.00098 | 0.0002 |
| `cuda-fp16` 27B | NVIDIA GPU | 0.00016 | 0.0001 |
| `web-portable` 0.8B | CPU（ONNX Runtime） | 0.0010 | 0.0002 |

### Valen-Decision-1.0 变体

Valen-Decision-1.0 ONNX 仓库提供 `fp32`、`q8-mlp`、`cuda-fp16`，0.8B 另有 `web-portable`。Python SDK 0.4.0 及更早版本、JavaScript SDK 0.3.0 及更早版本运行这些仓库。

| 模型 | `fp32` · CPU | `q8-mlp` · CPU | `cuda-fp16` · Python CUDA | `web-portable` · 浏览器 |
| --- | --- | --- | --- | --- |
| [Valen-Decision-1.0 0.8B](https://huggingface.co/Valen-Team/Valen-0.8B-ONNX) | 3.505 GB | 2.746 GB | 2.000 GB | 2.443 GB |
| [Valen-Decision-1.0 2B](https://huggingface.co/Valen-Team/Valen-2B-ONNX) | 8.948 GB | 6.343 GB | 5.184 GB | — |
| [Valen-Decision-1.0 4B](https://huggingface.co/Valen-Team/Valen-4B-ONNX) | 18.253 GB | 11.741 GB | 9.841 GB | — |

表中为发布清单中的十进制 GB 下载体积，包含视觉组件。实测内存、延迟与质量对比见模型卡片。在 Valen-Decision-1.0 的 CPU 实测中，`q8-mlp` 缩小 MLP 权重并降低文本内存占用，速度比 FP32 慢。CPU/CUDA 图使用 ONNX Runtime contrib 算子，不能直接替代浏览器图。

## CUDA

每个 Valen-Decision-1.5 模型包都包含 `cuda-fp16` 变体。在独立 Python 环境中，从 Python SDK 仓库根目录安装 GPU 依赖：

<Tabs groupId="python-installer">
<TabItem value="uv" label="uv">

```bash
uv pip install ".[cuda]"
```

</TabItem>
<TabItem value="pip" label="pip">

```bash
python -m pip install ".[cuda]"
```

</TabItem>
</Tabs>

```python
from valen_sdk import Valen

with Valen.local(
    "Valen-Team/Valen-Decision-1.5-0.8B-ONNX", variant="cuda-fp16",
    providers=[("CUDAExecutionProvider", {"use_tf32": "0"}), "CPUExecutionProvider"],
) as client:
    result = client.decisions(
        input="Please send my order to my new address.",
        questions=[{"name": "change_address", "type": "predicate",
                    "instructions": "Is the customer requesting a delivery address change?"}],
    )
    print(result.by_name("change_address").probability)
```

## 缓存与离线使用

所选变体已缓存后，可以禁止网络下载：

```python
from valen_sdk import Valen

with Valen.local(
    "Valen-Team/Valen-Decision-1.5-0.8B-ONNX", variant="fp32", local_files_only=True,
) as client:
    result = client.decisions(
        input="Please send my order to my new address.",
        questions=[{"name": "change_address", "type": "predicate",
                    "instructions": "Is the customer requesting a delivery address change?"}],
    )
    print(result.by_name("change_address").probability)
```

也可指定本地模型目录：`Valen.local("./models/Valen-Decision-1.5-0.8B-ONNX", variant="fp32", local_files_only=True)`。请保留清单、图与外部权重文件的原始目录结构。Node 中对应的选项名为 `cacheDir` 与 `localFilesOnly`。

## 图片与视频

在 Python SDK 仓库根目录，传入自己的本地媒体文件：

```bash
python examples/media.py /path/to/photo.jpg
python -m pip install ".[onnx,video]"
python examples/media.py /path/to/clip.mp4 --video
```

示例使用 Decisions 消息中的 `input_image` / `input_video`，视频采样四帧。完整代码见[媒体示例](https://github.com/Valen-Team/valen-sdk-python/blob/main/examples/media.py)。JavaScript SDK 也提供图片/视频示例；Node 视频需在系统中安装 FFmpeg 和 ffprobe。浏览器视频使用 WebCodecs，可用编码取决于浏览器支持情况。

## Bbox 问题

`bbox` 问题返回图片中目标的边界框、中心点和置信度。Python 与 JavaScript SDK 在本地通过 grounding 图回答，所有 Valen-Decision-1.5 模型包均包含该图，并可与判断、选择、评分问题放在同一请求中。下载示例图片：

```bash
curl -fL https://valen-team.github.io/cookbook/code/media/mug-counter.jpg -o mug-counter.jpg
```

```python
from valen_sdk import Valen

with Valen.local("Valen-Team/Valen-Decision-1.5-0.8B-ONNX", variant="fp32") as client:
    result = client.decisions(
        input=[{"role": "user", "content": [{"type": "input_image", "image_url": "mug-counter.jpg"}]}],
        questions=[
            {"name": "mug", "type": "bbox", "instructions": "The blue mug.", "image": 0},
            {"name": "sponge", "type": "bbox", "instructions": "The sponge."},
            {"name": "box", "type": "bbox", "instructions": "The white box."},
            {"name": "rack", "type": "bbox", "instructions": "The dish rack."},
            {"name": "full", "type": "predicate", "instructions": "The mug has coffee in it."},
        ],
    )
    for name in ("mug", "sponge", "box", "rack"):
        answer = result.by_name(name)
        print(name, answer.bbox, answer.point, answer.confidence)
    print("full", result.by_name("full").probability)
```

Valen-Decision-1.5-0.8B `fp32` 的实测结果（749 个输入 token）：

| 问题 | `bbox` | `point` | `confidence` / `probability` |
| --- | --- | --- | --- |
| `mug` | `[0.2533, 0.3112, 0.8276, 0.8263]` | `[0.5404, 0.5687]` | 0.9467 |
| `sponge` | `[0.0, 0.5077, 0.1936, 0.7243]` | `[0.0968, 0.616]` | 0.9226 |
| `box` | `[0.6213, 0.0, 0.9816, 0.3704]` | `[0.8014, 0.1852]` | 0.8786 |
| `rack` | `[0.0, 0.075, 0.3272, 0.4854]` | `[0.1636, 0.2802]` | 0.8566 |
| `full` | | | 0.98471 |

`bbox` 为 `[x1, y1, x2, y2]`，`point` 为 `[x, y]`，均按图片宽高归一化到 0–1。类型化的 SystemOne 请求使用 `valen_sdk` 中的 `Bbox(instructions=..., image=0)`，`result.bboxes` 汇总这些答案。JavaScript 提供与 `predicate`、`choice`、`score` 并列的 `bbox(instructions, image = 0)`，以及类型 `BboxQuestion` 和 `BboxAnswer`：

```js
import { Valen, bbox, predicate } from '@valen-team/sdk';

const client = await Valen.local('Valen-Team/Valen-Decision-1.5-0.8B-ONNX', { variant: 'fp32' });
try {
  const result = await client.systemOne(
    { messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: 'mug-counter.jpg' } }] }] },
    { mug: bbox('The blue mug.'), full: predicate('The mug has coffee in it.') },
  );
  console.log(result.answers.mug.bbox, result.answers.mug.point, result.answers.mug.confidence);
} finally {
  await client.close();
}
```

问题字段、答案字段和原生 Transformers 路径见 [Bbox 问题](./bbox.md)。

## 与大模型对比

`Valen.llm` 把同一个请求交给兼容 OpenAI 的服务、Anthropic 或 Gemini 模型回答，返回同样的类型化结果，因此同一套路由规则和测试集可以同时跑两边。选型前可以用它在自己的数据上比较决策、token 和延迟：

```python
from valen_sdk import Choice, Valen

questions = {"queue": Choice(instructions="Which team should handle this ticket?", criteria={
    "billing": "Payments, charges and refunds", "technical": "Bugs and crashes in the app"})}
for client in (Valen.remote("https://api.valen-team.workers.dev/v1", model="valen-2b"),
               Valen.llm("openai", "gpt-4o-mini")):  # 读取 OPENAI_API_KEY
    result = client.system_one("I was charged twice.", questions)
    print(result.model, result.choices["queue"].choice, result.usage.input_tokens)
```

`Valen.llm` 包含在基础包中；视频输入需安装 `valen-sdk[video]`，以抽帧方式发送。`usage` 额外记录重试次数和延迟，`debug["llm_attempts"]` 保留每次请求，便于重放。结构化输出、单选答案和重试等参数见 [Python README](https://github.com/Valen-Team/valen-sdk-python/blob/main/README_zh.md#与大模型对比)；可直接运行的对比脚本见 [`examples/llm_compare.py`](https://github.com/Valen-Team/valen-sdk-python/blob/main/examples/llm_compare.py)。

## Node.js 与 TypeScript

需要 Node.js 22.12+ 或 24，以及 Git：

```bash
git clone --branch npm-v0.4.0 --depth 1 https://github.com/Valen-Team/valen-sdk-js.git
cd valen-sdk-js
npm ci --ignore-scripts
node examples/local.mjs
```

示例在 CPU 上执行相同的三个决策，SDK 包内提供 TypeScript 类型。在自己的应用中，用 `await Valen.local('Valen-Team/Valen-Decision-1.5-0.8B-ONNX', { variant: 'fp32' })` 加载 Valen-Decision-1.5。安装到自己的应用、本地媒体与 `client.systemOne(...)` 的用法见 [JavaScript README](https://github.com/Valen-Team/valen-sdk-js)。需要 CUDA 时，可运行 Python 服务并从 Node 通过 HTTP 调用。

## 浏览器 WebGPU

浏览器示例可以独立使用。

<Steps>

### 启动示例

在新终端中克隆 JavaScript SDK 并进入示例目录；如果已经克隆，可直接进入 `valen-sdk-js/examples/browser`：

```bash
git clone --branch npm-v0.4.0 --depth 1 https://github.com/Valen-Team/valen-sdk-js.git
cd valen-sdk-js/examples/browser
npm install
npm run dev
```

### 运行模型

打开终端显示的 localhost 地址，点击 **Run locally**。示例加载 Valen-Decision-1.5 0.8B 的 `web-portable` 变体（约 2.456 GB），包含运行时资源、加载反馈与错误提示。在自己的页面中，用 `await Valen.local('Valen-Team/Valen-Decision-1.5-0.8B-ONNX', { variant: 'web-portable', device: 'webgpu' })` 加载。首次使用会下载并缓存模型组件。

### 构建生产版本

在 `examples/browser` 中运行 `npm run build` 和 `npm run preview` 可预览生产构建。部署需要 HTTPS 或 localhost、支持 WebGPU 的浏览器，以及示例中的 COOP/COEP 响应头。详见[浏览器示例](https://github.com/Valen-Team/valen-sdk-js/tree/main/examples/browser)。

</Steps>

## 协议与本地 HTTP 服务

Decisions 使用问题列表，是非判断返回 `probability`；SystemOne 使用以 ID 为键的问题字典，是非判断返回 `noul`。Python 方法为 `client.decisions(...)` 与 `client.system_one(...)`；JavaScript 为 `client.decisions(...)` 与 `client.systemOne(...)`。两种协议执行同一个模型，各仓库均提供可独立运行的 SystemOne 示例。

在 Python SDK 仓库根目录，启动本地 ONNX 服务：

```bash
python -m pip install ".[onnx,server]"
valen serve --model Valen-Team/Valen-Decision-1.5-0.8B-ONNX --model-name valen --port 8000
```

服务监听 `http://127.0.0.1:8000`，提供 `/v1/decisions` 与 `/v1/systemone`。在另一个终端运行 `python examples/http_client.py` 即可调用。应用中使用 `Valen.remote("http://127.0.0.1:8000/v1", model="valen")` 接入；仅 HTTP 客户端无需本地模型权重或 ONNX Runtime，Python HTTP 客户端支持 Python 3.10+。

:::note[通过 HTTP 发送媒体]
HTTP 图片/视频需使用内嵌的 base64 data URL；SDK 直接推理示例中的本地路径不能作为 HTTP 媒体地址。视频解码还需安装 `python -m pip install ".[video]"`。先用上方纯文本 HTTP 示例确认服务可用，再加入媒体输入。
:::

SDK 默认 `execution="shared_state"`，在同一请求中共享一次前向计算；`execution="question"` 分别编译各问题。`temperature` 默认为 1。端点结构见 [API 文档](./api.md)；缓存、线程、媒体与鉴权选项见 SDK README。

## 原生 C++ 文本集成

[C++ 仓库](https://github.com/Valen-Team/valen-sdk-cpp) 提供模型下载脚本、Rust tokenizer/模板组件、CMake 构建步骤及完整的 SystemOne JSON 请求。它在 C++ 进程内直接运行 FP32 CPU 文本推理，每个进程处理一次请求，可加载 Valen-Decision-1.5 和 Valen-Decision-1.0 模型包。真实模型验证覆盖 macOS ARM 上的 Valen-Decision-1.5 0.8B，结果与 Python SDK 一致。图片、视频、Decisions 或 HTTP 请使用 Python 或 JavaScript。

## 下一步

<Cards>
<Card title="Cookbook" href="/zh-Hans/cookbook/" icon="book-open">完整的工单分流、图片筛选与视频标注，附实测输出。</Card>
<Card title="GGUF 本地服务" href="/zh-Hans/docs/valen/gguf/" icon="terminal">用定制运行时在 Linux CPU 上提供 HTTP 服务。</Card>
<Card title="Transformers 推理" href="/zh-Hans/docs/valen/quickstart/" icon="laptop">用 PyTorch 运行原生 Python 模型。</Card>
<Card title="模型下载" href="/zh-Hans/docs/resources/" icon="database">权重、ONNX 模型包、数据集与在线体验。</Card>
</Cards>

[Valen 源码](https://github.com/Valen-Team/Valen)
