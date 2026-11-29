---
title: SGLang 部署
sidebar_label: SGLang 部署
description: 用 SGLang 在一张 NVIDIA GPU 上提供 Valen HTTP 服务，可使用预构建镜像，也可安装插件。
mdx:
  format: mdx
---

# SGLang 部署

两种方式提供相同的 SystemOne 和 Decisions 接口，都运行在官方 SGLang 0.5.23 运行环境上，区别只在于这个环境如何到达你的机器。选择适合现有环境的方式：

<Cards>
<Card title="镜像部署" href="/zh-Hans/docs/valen/sglang-image/" icon="rocket">使用 Docker，打包完整服务运行环境：构建一个镜像后直接启动。</Card>
<Card title="插件部署" href="/zh-Hans/docs/valen/sglang-plugin/" icon="terminal">在指定版本的官方 SGLang 环境中安装 Valen wheel。</Card>
</Cards>
