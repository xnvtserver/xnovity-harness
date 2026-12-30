# Agent Note: Ollama 提供方路由

Status: implemented

[English](2026-12-30-ollama-provider-route.md) | 中文

## 问题

用户需要选择 Ollama 提供的模型，而不必把本地服务当作通用网关，也不应因暂时停止使用而丢失配置。Ollama 的 tags 列表不提供 Harness 拟合请求所需的容量元数据。

## 决策

`dsh-llm-pi-ai` 声明 `ollama` 路由，默认使用 `openai-completions`、`http://127.0.0.1:11434/v1` 和原生 `GET /api/tags` 模型发现。除非配置 `enabled: false`，该配置默认启用。Models 开关只写入此字段，因此禁用会撤回路由，但不会删除配置或凭据引用。会话不会自动切换；再次发送前必须重新启用路由或选择其他模型。

Ollama tags 不报告上下文或输出限制。未描述的模型使用 `contextWindow: 8192` 和 `maxTokens: 1024`；适配器将 1024 作为默认请求上限。这些值是 Harness 侧的估算和请求限制。`contextWindow` 不会设置 Ollama 运行时上下文，这些默认值也不能证明服务端 RAM 用量会降低。

## 考虑过的替代方案

**将 Ollama 当作自定义 OpenAI 兼容网关。** 因为用户必须手动填写协议、端点和模型 ID，也无法使用 Ollama 原生 tags 列表，所以不采用此方案。

**禁用时删除配置。** 因为暂时不使用不应丢弃端点、模型列表或凭据引用，所以不采用此方案。

**使用 `contextWindow` 设置 Ollama 运行时上下文。** 因为此集成发送 OpenAI 兼容聊天请求，并不设置 Ollama 的运行时上下文选项，所以不采用此方案。Harness 容量估算不能作为服务端内存用量的证据。

## 后果

用户通过 Models 页选择该路由以启用；默认端点是 loopback 服务，用户可以配置其他端点。选择它会向该端点发送模型可见请求内容；端点运营者不属于本仓库。Ollama 是第三方项目；此集成不表示与其有关联或认可其项目。

## 验证

模拟 wire 测试覆盖 `/api/tags` 模型发现、聊天请求、路由默认值与禁用行为。没有验证真实 Ollama 服务器版本或服务端内存变化。
