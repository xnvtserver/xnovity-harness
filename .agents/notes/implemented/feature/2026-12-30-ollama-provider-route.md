# Agent Note: Ollama provider route

Status: implemented

English | [中文](2026-12-30-ollama-provider-route.zh.md)

## Problem

Users need to select models served by Ollama without treating a local server as a generic gateway or losing its profile when they temporarily stop using it. Ollama's tags listing does not provide the capacity metadata Harness uses to fit requests.

## Decision

`dsh-llm-pi-ai` declares an `ollama` route with `openai-completions`, `http://127.0.0.1:11434/v1`, and native `GET /api/tags` discovery. A profile is enabled unless `enabled: false`; the Models switch writes only that field, so disabling withdraws the route without deleting its profile or credential reference. Sessions are not redirected and must re-enable the route or select another model before sending again.

Ollama tags do not report context or output limits. Undescribed models use `contextWindow: 8192` and `maxTokens: 1024`; the adapter applies 1024 as the default request cap. These are Harness-side estimates and request limits. `contextWindow` does not set Ollama's runtime context, and the defaults do not establish a reduction in server RAM use.

## Alternatives considered

**Treat Ollama as a custom OpenAI-compatible gateway.** Rejected because this requires users to enter the protocol, endpoint, and model ids by hand and cannot use Ollama's native tags listing.

**Delete the profile when disabling Ollama.** Rejected because temporary non-use should not discard the endpoint, model list, or credential reference.

**Use `contextWindow` to set Ollama's runtime context.** Rejected because this integration sends OpenAI-compatible chat requests and does not set Ollama's runtime context option. The Harness capacity estimate is not evidence of server memory use.

## Consequences

The route is opt-in through the Models page and defaults to the loopback server; users can configure another endpoint. Selecting it sends model-visible request content to that endpoint, whose operator is outside this repository. Ollama is a third-party project; the integration states no affiliation or endorsement.

## Verification

Mocked wire tests cover `/api/tags` discovery, chat requests, route defaults, and disabled-route behavior. No real Ollama server version or server-memory change is verified.
