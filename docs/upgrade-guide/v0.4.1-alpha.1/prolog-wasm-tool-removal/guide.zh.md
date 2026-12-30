---
kind: upgrade-guide
description: "Natural Prolog WebAssembly 工具包及其 `natural_prolog` 模型工具已移除。"
---

# 移除 Natural Prolog WebAssembly 工具

[English](guide.md) | 中文

## 变更

`@deepseek-ai/dsh-tool-prolog-wasm` 包及其 `natural_prolog` 模型工具已不再属于工作区。安装或挂载此包的组合会受到影响。没有替代工具。

## 迁移

1. 如果通过 bundle 添加了此包，请从 profile 的已安装 bundle 列表中删除它。如果直接挂载了此包，请从 profile patch 或 `cordis.yml` 中删除名称为 `@deepseek-ai/dsh-tool-prolog-wasm` 的 `natural-prolog-wasm` 条目。删除对此包的直接依赖。
2. 删除会调用 `natural_prolog` 的工作流和工具允许列表。Harness 不再注册此工具。
3. 启动受影响的 profile，并确认插件加载过程不再依赖已移除的插件，且模型工具列表中不含 `natural_prolog`。
