---
title: SGLang deployment
sidebar_label: SGLang deployment
description: Serve Valen over HTTP from one NVIDIA GPU with SGLang, from a prebuilt image or by installing the plugin.
mdx:
  format: mdx
---

# SGLang deployment

Both routes serve the same SystemOne and Decisions endpoints and run on the official SGLang 0.5.23 runtime; they differ in how that runtime reaches your machine. Choose the one that fits your environment:

<Cards>
<Card title="Image deployment" href="/docs/valen/sglang-image/" icon="rocket">Docker with the complete serving runtime: build one image and start it.</Card>
<Card title="Plugin deployment" href="/docs/valen/sglang-plugin/" icon="terminal">Install the Valen wheel in the required official SGLang environment.</Card>
</Cards>
