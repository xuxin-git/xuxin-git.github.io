import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于 xuxin —— 一个热爱技术与设计的创造者。",
};

const focuses = [
  {
    emoji: "⌘",
    title: "前端工程",
    description: "用 React、Next.js 与 TypeScript 构建快速、可维护的界面，关注性能与开发体验。",
  },
  {
    emoji: "✦",
    title: "产品设计",
    description: "相信好的设计是清晰的表达。喜欢打磨细节，让复杂的东西变得简单好用。",
  },
  {
    emoji: "✎",
    title: "写作分享",
    description: "把踩过的坑和想明白的事写下来。教是最好的学，分享是更好的沉淀。",
  },
];

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Figma",
  "Git",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
          About me
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">关于我</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{siteConfig.tagline}</p>
      </header>

      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,1fr)_290px]">
        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-bold tracking-tight">你好，我是 xuxin 👋</h2>
            <div className="mt-5 space-y-5 leading-8 text-muted">
              <p>
                我是一个对技术充满好奇的开发者，也是一个喜欢把想法写成文字的记录者。过去几年里，我在前端工程、产品设计和内容创作之间来回穿梭，越走越觉得这三件事其实是一件事——<strong className="font-semibold text-foreground">如何把复杂的东西，优雅地呈现给别人</strong>。
              </p>
              <p>
                这个博客诞生于一个简单的念头：把学习路上那些「原来如此」的瞬间留下来。没有宏大的叙事，只有真实的实践、踩过的坑，以及一些可能对你有用的经验。
              </p>
              <p>
                工作之外，我通常会泡一杯咖啡，读几页书，或者折腾一些没什么用但很有趣的小项目。如果你也恰好对某个话题感兴趣，欢迎通过下面的方式联系我。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight">我在做什么</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {focuses.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent/50"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-lg text-accent-ink">
                    {item.emoji}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight">我的工具箱</h2>
            <p className="mt-3 text-sm text-muted">日常使用、也乐于交流的技术与工具。</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight">保持联系</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              无论是交流技术、讨论设计，还是单纯打个招呼，都欢迎找我聊聊。
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover"
              >
                给我发邮件
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
              >
                GitHub
              </a>
              <Link
                href="/posts"
                className="inline-flex items-center rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
              >
                读我的文章
              </Link>
            </div>
          </section>
        </div>

        <aside>
          <div className="sticky top-24 overflow-hidden rounded-3xl border border-border bg-card">
            <div className="relative h-28 bg-gradient-to-br from-violet-500/25 via-fuchsia-400/15 to-sky-400/20">
              <div className="grid-bg absolute inset-0" />
            </div>
            <div className="px-6 pb-6">
              <div className="-mt-10 grid size-20 place-items-center rounded-2xl border-4 border-card bg-accent text-3xl font-bold text-white shadow-lg shadow-accent/30">
                x
              </div>
              <h2 className="mt-4 text-lg font-bold tracking-tight">xuxin</h2>
              <p className="mt-1 text-sm text-muted">开发者 / 写作者 / 终身学习者</p>
              <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">所在地</dt>
                  <dd className="text-right font-medium">{siteConfig.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">邮箱</dt>
                  <dd className="truncate text-right font-medium">{siteConfig.email}</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
