---
description: "Local Natural Prolog WebAssembly tool for explicit Harness compositions."
kind: "package-reference"
---

# @deepseek-ai/dsh-tool-prolog-wasm

English | [中文](README.zh.md)

## Summary

This experimental plugin registers `natural_prolog`, a model-facing tool that evaluates Natural Prolog source in a fresh WebAssembly interpreter session with the project's basic knowledge base. It loads the Emscripten output built in the sibling `prolog-inter` project from a configured absolute path on the Host.

## Configuration

Build `prolog_wasm.mjs` and its adjacent `prolog_wasm.wasm` first. The package includes an opt-in bundle patch that reads `PROLOG_WASM_MODULE` as the absolute path to `prolog_wasm.mjs`. Set that variable when launching the Host, or add this row to a Harness profile patch:

```yml
- insert:
    - id: natural-prolog-wasm
      name: '@deepseek-ai/dsh-tool-prolog-wasm'
      config:
        modulePath: /absolute/path/to/prolog-inter/build-wasm/prolog_wasm.mjs
```

The plugin fails to load if the module is missing or invalid. `modulePath` must name an `.mjs` file. The module loads from the Host filesystem; the model cannot select or change the path. Use a Host profile (`x --profile headless`, for example) with this patch installed.

## Model Experience

The model supplies additional facts, rules, and questions as `source`; each statement ends in a period. The bundled knowledge base covers basic kind links for living things, food, and vehicles. The tool returns answers and diagnostics as text. A call cannot use facts from another call. Source is limited to 65,536 UTF-8 bytes. The interpreter rejects file imports, stops after 100 answers or 1,000,000 engine steps, and runs without the optional WordNet lexicon in the documented build.

## Known Limitations and Deferred Work

The module is built locally and is not included in this package. This plugin supports the Node Emscripten build and one source string per call. It does not provide persistent Prolog sessions or file-based modules.
