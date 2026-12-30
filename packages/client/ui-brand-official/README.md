---
description: "Xnovity Harness sidebar artwork registered through Cordis slots."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

English | [中文](README.zh.md)

## Summary

This package supplies the Xnovity Harness mark and name for the sidebar in an `official` client build. The Web and Desktop compositions load it through Cordis. Other build profiles use the same Xnovity mark and local title from the shell fallback.

## Table of Contents

- [Use this package](#use-this-package)
- [Implementation](#implementation)
- [Replacing the brand](#replacing-the-brand)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

<a id="use-this-package"></a>
## Use this package

The package mounts with the shipped Web and Desktop compositions. Set `DSH_CLIENT_BUILD_PROFILE=official` to register its sidebar slot occupants. The product name is displayed beside the mark; the mark and name remain separate occupants so a deployment can replace either through the slot registry.

<a id="implementation"></a>
## Implementation

The client entry registers `sidebar.brand.mark` and `sidebar.brand.name` through nested `ctx.slots.inject()` calls. The registrations wait for the sidebar declaration and dispose together. The Host entry is an empty Loader seat. The shared mark lives in `ui-primitives`, so both official and local sidebar builds display the same Xnovity artwork.

The browser title comes from `DSH_CLIENT_TITLE` at build time. The home hero uses the shared Xnovity mark through its own slot fallback. This package makes no model requests.

<a id="replacing-the-brand"></a>
## Replacing the brand

A deployment may omit this plugin and register its own components for the sidebar slots and `conversation.hero.brand.mark`. Keep the Cordis slot registrations and disposal behavior when composing another brand.

<a id="model-experience"></a>
## Model Experience

None, as browser-side presentation occupants; registers nothing model-facing.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

<a id="known-limitations-and-deferred-work"></a>

These limits define how deployments can replace the supplied brand.

- **No brand configuration** — deployments that need another identity must register their own components in the sidebar slots.

<a id="dev-note"></a>
### Dev Note

The legacy whale artwork modules remain in `src/client/home-whale/`, but this plugin does not register them.
