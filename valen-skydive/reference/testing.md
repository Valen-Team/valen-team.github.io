---
title: Run and test
description: Run the current source checkout on a graphical desktop. For installers, use the installation guide instead.
---

# Run and test

## Launch from source

Install Node.js 22.12+ and npm. Keep optional platform dependencies enabled.

```sh
git clone https://github.com/Valen-Team/valen-skydive.git
cd valen-skydive
npm ci
npx install-electron
npm start
```

A fresh profile opens the [setup wizard](../start/quickstart.md). For the browser preview alone, run `npm run build:demo` and open `out/open-skydive.html`. The preview cannot control desktop apps.

## What to test

Use the [test guide](https://github.com/Valen-Team/valen-skydive/blob/main/docs/testing.md) for commands, display isolation and device reports. Check the [package scripts](https://github.com/Valen-Team/valen-skydive/blob/main/package.json) in the checkout you're testing. For a regression, record the commit and whether you started with a fresh or upgraded profile.
