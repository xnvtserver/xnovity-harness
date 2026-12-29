---
description: "供显式 Harness 配置使用的本地 Natural Prolog WebAssembly 工具。"
kind: "package-reference"
---

# @deepseek-ai/dsh-tool-prolog-wasm

[English](README.md) | 中文

## 概要

此实验性插件注册模型工具 `natural_prolog`，在预装项目基础知识库的全新 WebAssembly 解释器会话中执行 Natural Prolog 源码。插件从 Host 上配置的绝对路径加载同级 `prolog-inter` 项目构建的 Emscripten 模块。

## 配置

先构建 `prolog_wasm.mjs` 及同目录的 `prolog_wasm.wasm`。包内的可选 bundle patch 从 `PROLOG_WASM_MODULE` 环境变量读取 `prolog_wasm.mjs` 的绝对路径。启动 Host 时设置该变量，或将以下条目加入 Harness profile patch：

```yml
- insert:
    - id: natural-prolog-wasm
      name: '@deepseek-ai/dsh-tool-prolog-wasm'
      config:
        modulePath: /absolute/path/to/prolog-inter/build-wasm/prolog_wasm.mjs
```

模块缺失或无效时，插件加载失败。`modulePath` 必须指向 `.mjs` 文件。模块从 Host 文件系统加载，模型无法选择或修改该路径。请在 Host profile 中安装此 patch，例如 `x --profile headless`。

## 模型体验

模型通过 `source` 提交额外的事实、规则和问题，每条语句以句号结尾。内置知识库包含生物、食物与交通工具的基础类别关系。工具以文本返回答案和诊断。不同调用之间不共享事实。源码上限为 65,536 个 UTF-8 字节。解释器拒绝文件导入，最多返回 100 个答案、执行 1,000,000 个引擎步骤；上述构建不包含可选的 WordNet 词库。

## 已知限制与后续工作

模块在本地构建，不随此包发布。插件只支持 Node Emscripten 构建及每次调用的一段源码。不提供持久化 Prolog 会话或基于文件的模块。
