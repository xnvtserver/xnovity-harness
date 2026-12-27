---
description: "通过 Cordis 插槽注册的 Xnovity Harness 侧栏图形。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

[English](README.md) | 中文

## 概述

本包在 `official` 客户端构建中提供 Xnovity Harness 的侧栏标志和名称。Web 和 Desktop 组合通过 Cordis 加载它。其他构建 profile 使用壳层回退中的同一 Xnovity 标志和本地标题。

## 目录

- [使用本包](#use-this-package)
- [实现](#implementation)
- [替换品牌](#replacing-the-brand)
- [开发备注](#dev-note)

<a id="use-this-package"></a>
## 使用本包

随产品提供的 Web 与 Desktop 组合会加载本包。设置 `DSH_CLIENT_BUILD_PROFILE=official` 后，本包注册侧栏插槽组件。产品名称位于标志旁边；标志与名称占用独立插槽，因此部署可以分别替换。

<a id="implementation"></a>
## 实现

客户端入口通过嵌套的 `ctx.slots.inject()` 注册 `sidebar.brand.mark` 和 `sidebar.brand.name`。注册等待侧栏声明，并一同清理。Host 入口是空的 Loader 插槽。共享标志位于 `ui-primitives`，因此官方与本地侧栏构建使用同一 Xnovity 图形。

浏览器标题由构建时的 `DSH_CLIENT_TITLE` 决定。首页主视觉通过自己的插槽回退使用共享 Xnovity 标志。本包不会发送模型请求。

<a id="replacing-the-brand"></a>
## 替换品牌

部署可以省略本插件，为侧栏插槽和 `conversation.hero.brand.mark` 注册自己的组件。组合其他品牌时，仍应保留 Cordis 插槽的注册与清理行为。

<a id="dev-note"></a>
### 开发备注

上游的鲸鱼动画仍保留在源码树中，以兼容直接使用其模块的调用方，但 Xnovity 组合不会将其注册为首页视觉层组件。
