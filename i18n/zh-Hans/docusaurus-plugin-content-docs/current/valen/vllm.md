---
title: vLLM 部署
sidebar_label: vLLM 部署
description: 用 vLLM 在一张 NVIDIA GPU 上提供 Valen HTTP 服务，可使用预构建镜像，也可安装插件。
mdx:
  format: mdx
---

# vLLM 部署

两种部署方式都提供 SystemOne 和 Decisions 接口。预构建镜像和下文的插件示例使用 vLLM 0.33.0。在已有的 vLLM 0.35.0 环境中，请从 Valen 的 `main` 分支构建插件，以包含[模型运行器兼容改动](https://github.com/Valen-Team/Valen/pull/55)。

<Cards>
<Card title="镜像部署" href="/zh-Hans/docs/valen/vllm-image/" icon="rocket">使用 Docker，打包完整服务运行环境：构建一个镜像后直接启动。</Card>
<Card title="插件部署" href="/zh-Hans/docs/valen/vllm-plugin/" icon="terminal">在指定版本的官方 vLLM 环境中安装 Valen wheel。</Card>
</Cards>
