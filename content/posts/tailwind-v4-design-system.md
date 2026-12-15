---
title: "Tailwind CSS v4 设计系统实战"
description: "从 @theme 到自定义暗色模式，聊聊 Tailwind v4 的设计令牌体系，以及如何用它搭出一套可维护的主题。"
date: "2026-12-06"
tags: ["技术", "设计"]
featured: false
---

Tailwind CSS v4 最大的变化，是**配置从 JavaScript 搬进了 CSS**。一开始我觉得这只是语法糖，用下来才发现它改变了组织样式的方式。

## 配置即样式

v4 不再需要 `tailwind.config.js`，一切从 `@import` 开始：

```css
@import "tailwindcss";

@theme {
  --color-brand: #7c3aed;
  --font-display: "Inter", system-ui, sans-serif;
}
```

定义完之后，`bg-brand`、`text-brand`、`font-display` 这些工具类就自动可用了。设计令牌和样式写在同一个文件里，不再需要来回切换。

## 语义化令牌

我习惯把「原始色值」和「语义角色」分开：

```css
:root {
  --background: #fbfaf8;
  --foreground: #1c1917;
  --accent: #7c3aed;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-accent: var(--accent);
}
```

组件里只写 `bg-background`、`text-foreground`，永远不会出现 `bg-gray-50` 这种和具体色值绑定的类名。换主题时只改变量，组件一行不动。

## 基于 class 的暗色模式

v4 的暗色模式默认是 `prefers-color-scheme`，但博客需要用户手动切换。只需一行：

```css
@custom-variant dark (&:where(.dark, .dark *));
```

然后在 `<html>` 上加/去 `dark` 类即可。配合一小段内联脚本在首屏绘制前读取本地存储，就不会有闪烁问题。

### 避免 hydration 不匹配

主题按钮 icons 不要依赖 React 状态决定渲染，而是让 CSS 决定：

```tsx
<svg className="hidden dark:block">...</svg>
<svg className="block dark:hidden">...</svg>
```

服务端渲染时两边都存在，客户端只需要切换一个 class，自然不会有 hydration 警告。

## 一点感受

Tailwind v4 让「设计系统」这件事变得更轻了。你不需要一个庞大的配置文件，也不需要抽出一堆语义类名——**令牌就是文档，工具类就是用法说明**。

对于个人项目和小团队，这大概是目前最舒服的写法。
