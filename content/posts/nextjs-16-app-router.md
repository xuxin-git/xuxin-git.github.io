---
title: "用 Next.js 16 搭建现代博客的完整实践"
description: "从 App Router 到服务端组件，从 Markdown 渲染到静态生成——记录这个博客背后的技术选型与实现细节。"
date: "2026-12-10"
tags: ["技术", "前端"]
featured: false
---

最近把这个博客从零搭了一遍。趁着记忆还新鲜，把技术选型和几个关键实现记下来，供以后参考。

## 技术栈的选择

最终选定的组合是：

| 层面 | 选择 | 理由 |
| --- | --- | --- |
| 框架 | Next.js 16 | App Router + React 19，服务端组件默认，生态成熟 |
| 样式 | Tailwind CSS v4 | CSS-first 配置，构建快，设计令牌清晰 |
| 语言 | TypeScript | 类型即文档，重构时尤其省心 |
| 内容 | Markdown + gray-matter | 纯文件、可版本控制、迁移成本低 |

没有数据库，没有 CMS。文章就是 `content/posts/` 下的 Markdown 文件，部署时静态生成。**对个人博客来说，简单本身就是一种功能。**

## App Router 的几个关键点

### params 现在是 Promise

在 Next.js 15+ 中，动态路由的 `params` 变成了异步对象。这一点在迁移旧代码时最容易踩坑：

```tsx
// ✅ 正确
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  return <Article post={post} />;
}
```

```tsx
// ❌ 已废弃
export default function Page({ params }: { params: { slug: string } }) {
  const { slug } = params; // 拿不到正确的值
}
```

### 服务端组件的边界

数据读取全部放在服务端组件里，Markdown 解析、文件系统访问都不会进入客户端 bundle。只有搜索框、标签筛选和主题切换这些真正需要交互的部分才标记 `"use client"`。

这样做的结果是：首屏 JavaScript 极少，页面在手机上也能秒开。

## Markdown 渲染管线

我用的是 unified 生态：

```ts
const result = await unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeHighlight, { detect: true, ignoreMissing: true })
  .use(rehypeStringify)
  .process(markdown);
```

`remark-gfm` 让表格和任务列表可用，`rehype-highlight` 负责代码高亮。为了支持目录跳转，我还给 `h2`/`h3` 注入了 `id`，并单独提取标题生成右侧目录。

> 一个小坑：标题里如果包含代码或链接，提取纯文本时要先把 HTML 标签剥掉，否则生成的锚点会带上尖括号。

## 静态生成与元信息

通过 `generateStaticParams` 预生成所有文章路径，`generateMetadata` 为每篇文章生成独立的标题和 Open Graph 信息：

```ts
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}
```

新文章只要往目录里丢一个 `.md` 文件，重新构建即可。没有后台，没有发布流程，也没有数据库迁移。

## 写在最后

这套架构的核心思路只有一句话：**把复杂性留在构建时，把简单留给运行时。**

对博客这种内容更新频率不高、但访问速度很重要的场景，它几乎是最优解。
