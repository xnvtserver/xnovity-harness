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

<a id="dev-note"></a>
### Dev Note

The previous upstream whale animation remains in the source tree for compatibility with consumers of its modules, but the Xnovity composition does not register it as a hero frame occupant.
