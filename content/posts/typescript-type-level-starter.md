---
title: "TypeScript 类型体操入门：从困惑到顺手"
description: "条件类型、映射类型、模板字面量类型——这些看似玄学的语法，其实都有很实际的用途。"
date: "2026-11-28"
tags: ["技术", "TypeScript"]
featured: false
---

第一次看到别人写出的类型体操，我的反应是：这是代码还是谜语？

后来慢慢明白，类型体操不是炫技，而是**把运行时的约束提前到编译期**。只要掌握了几个基本零件，很多日常问题都能优雅地解决。

## 条件类型：类型的 if

条件类型的写法和普通三元表达式很像：

```ts
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<123>;      // false
```

真正有用的场景是配合泛型做分支处理。比如一个根据状态码推导结果类型的函数：

```ts
type Result<T extends number> = T extends 200
  ? { ok: true; data: string }
  : { ok: false; error: string };
```

## 映射类型：批量改造

映射类型可以遍历一个类型的所有键：

```ts
type Optional<T> = {
  [K in keyof T]?: T[K];
};

type ReadonlyRecord<T> = {
  readonly [K in keyof T]: T[K];
};
```

`Partial`、`Readonly`、`Pick`、`Omit` 这些内置工具类型，底层都是映射类型。理解之后，自己写 variations 就很自然了。

### 一个实际例子

假设有一组配置项，用户传入时需要都可选，但内部使用时都必填：

```ts
interface Config {
  host: string;
  port: number;
  timeout: number;
}

type UserConfig = Partial<Config>;
type ResolvedConfig = Required<Config>;
```

类型系统帮你记住了「这个阶段哪些字段还没补全」。

## 模板字面量类型

这是我觉得最有意思的一个特性：

```ts
type EventName = `on${Capitalize<string>}`;

type Route = `/${string}`;
type ApiPath = `/api/${Route}`;
```

配合联合类型，可以把字符串的规则写进类型里：

```ts
type Method = "get" | "post" | "put" | "delete";
type HandlerName = `handle${Capitalize<Method>}`;
// "handleGet" | "handlePost" | "handlePut" | "handleDelete"
```

## 什么时候该停手

类型体操很容易上瘾，但有一点很重要：**类型是为可读性服务的，不是为炫技服务的。**

如果一个类型连写它的作者在三个月后都读不懂，那它带来的就不是安全，而是负担。我的经验是：

1. 先用最简单的类型解决问题；
2. 确实重复出现、且有明确约束时，再抽象；
3. 给复杂类型写一行注释，说明它解决什么问题。

类型是写给人看的，顺便给编译器看。
