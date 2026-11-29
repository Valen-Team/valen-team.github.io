---
title: 保存、恢复与导出
description: 保留某一步训练结果、继续中断的训练、加载 checkpoint 推理，并导出微调后的模型用于部署。
mdx:
  format: mdx
---

# 保存、恢复与导出

训练将日志和配置写入输出目录，最新 checkpoint 保存在 `latest/`。冻结权重仍依赖原来的 `model_path`。

:::warning[`latest/` 会被覆盖]
每次保存 checkpoint 都会覆盖 `latest/`。要保留某一步，在保存结束后复制整个目录。
:::

## 恢复训练

```bash
python -m valen.train --config finetune.json --resume output/domain/run/latest
```

`--resume` 继续原训练，恢复优化器、随机状态和数据游标，保持原进程数、数据与学习率。需要更换数据或训练阶段时，用 `--initialize` 开始新实验。

## 加载

```bash
python -m valen.inference --checkpoint output/domain/run/latest \
  --data test.jsonl --output predictions.jsonl
```

参数说明和每条记录的输出格式见[训练 checkpoint 推理](./checkpoint-inference.md)。

## 导出

训练 checkpoint 不是可独立部署的模型。Adapter 导出仍需匹配基座；完整导出将 adapter 合并入基座，全量 SFT 则导出全部训练权重。

<Steps>

### 选择 checkpoint

导出的 checkpoint 需停在一个 epoch 结束处，[导出工具](https://github.com/Valen-Team/Valen/blob/main/scripts/export/qwen/merge_checkpoint.py)从训练写在 `latest/` 同级的 `metrics.jsonl` 读取这一信息。

### 运行导出工具

```bash
python scripts/export/qwen/merge_checkpoint.py \
  --checkpoint output/valen-finetune/lora/latest --output export/my-model --work export/work \
  --runtime-source . --validation-data /path/to/validation --attn-implementation sdpa
```

`--validation-data` 是一个目录，包含 `general.jsonl`（覆盖 Choice、Noul、Score 的图片记录）和 `video.jsonl`（首条记录含三种题型）；VisualDecisionBench 的 `visualdecisionbench_image.jsonl` 与 `visualdecisionbench_video.jsonl` 可直接使用，相对媒体路径按当前工作目录解析。工具以权重文件的哈希标识基座模型，比较合并前、合并后和重新加载后的预测，并写出 `validation.json`。微调后的 Valen-Decision-1.5 模型在导出中保留 `bbox_blocks` 注意力和定位头。

### 核对并部署

导出后先核对原生预测，再按 [ONNX](./onnx.md) 或 [GGUF](./gguf.md) 部署。

</Steps>
