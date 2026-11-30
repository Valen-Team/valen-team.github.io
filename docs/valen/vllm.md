---
title: vLLM deployment
sidebar_label: vLLM deployment
description: Serve Valen over HTTP from one NVIDIA GPU with vLLM, from a prebuilt image or by installing the plugin.
mdx:
  format: mdx
---

# vLLM deployment

Both routes serve the same SystemOne and Decisions endpoints and run on the official vLLM 0.33.0 runtime; they differ in how that runtime reaches your machine. Choose the one that fits your environment:

<Cards>
<Card title="Image deployment" href="/docs/valen/vllm-image/" icon="rocket">Docker with the complete serving runtime: build one image and start it.</Card>
<Card title="Plugin deployment" href="/docs/valen/vllm-plugin/" icon="terminal">Install the Valen wheel in the required official vLLM environment.</Card>
</Cards>
