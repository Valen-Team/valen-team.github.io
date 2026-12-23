---
title: vLLM deployment
sidebar_label: vLLM deployment
description: Serve Valen over HTTP from one NVIDIA GPU with vLLM, from a prebuilt image or by installing the plugin.
mdx:
  format: mdx
---

# vLLM deployment

Both routes serve SystemOne and Decisions. The prebuilt image and the plugin example use vLLM 0.33.0. For an existing vLLM 0.35.0 environment, build the plugin from Valen’s `main` branch to include the [model runner compatibility changes](https://github.com/Valen-Team/Valen/pull/55).

<Cards>
<Card title="Image deployment" href="/docs/valen/vllm-image/" icon="rocket">Docker with the complete serving runtime: build one image and start it.</Card>
<Card title="Plugin deployment" href="/docs/valen/vllm-plugin/" icon="terminal">Install the Valen wheel in the required official vLLM environment.</Card>
</Cards>
