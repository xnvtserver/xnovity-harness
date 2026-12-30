---
kind: upgrade-guide
description: "The Natural Prolog WebAssembly tool package and its `natural_prolog` model tool are removed."
---

# Remove the Natural Prolog WebAssembly tool

English | [中文](guide.zh.md)

## Change

The `@deepseek-ai/dsh-tool-prolog-wasm` package and its `natural_prolog` model tool are no longer part of the workspace. This affects compositions that install or mount that package. No replacement is provided.

## Migration

1. Remove the package from the profile's installed bundle list if you added it as a bundle. If you mounted it directly, remove the `natural-prolog-wasm` row that names `@deepseek-ai/dsh-tool-prolog-wasm` from your profile patch or `cordis.yml`. Remove any direct dependency on that package.
2. Remove workflows and tool allowlists that call `natural_prolog`. The Harness no longer registers that tool.
3. Start the affected profile and confirm it loads without the removed plugin and that its model tool list does not include `natural_prolog`.
