import Link from "next/link";
import { siteConfig } from "@/lib/site";

function CodeWindow() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-accent/20 via-fuchsia-400/10 to-sky-400/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/10">
        <div className="flex items-center gap-2 border-b border-border bg-code-bg px-4 py-3">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono text-[11px] text-muted">xuxin.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 text-[12px] leading-7 sm:text-[13px]">
          <code className="block">
            <span className="block">
              <span className="text-violet-500 dark:text-violet-400">const</span> me = {"{"}
            </span>
            <span className="block pl-4">
              name: <span className="text-emerald-600 dark:text-emerald-400">&quot;xuxin&quot;</span>,
            </span>
            <span className="block pl-4">
              role: <span className="text-emerald-600 dark:text-emerald-400">&quot;开发者 / 写作者&quot;</span>,
            </span>
            <span className="block pl-4">
              loves: [<span className="text-emerald-600 dark:text-emerald-400">&quot;代码&quot;</span>,{" "}
              <span className="text-emerald-600 dark:text-emerald-400">&quot;设计&quot;</span>,{" "}
              <span className="text-emerald-600 dark:text-emerald-400">&quot;咖啡&quot;</span>],
            </span>
            <span className="block">{"};"}</span>
            <span className="block">&nbsp;</span>
            <span className="block">
              <span className="text-violet-500 dark:text-violet-400">while</span> (learning) {"{"}
            </span>
            <span className="block pl-4">
              <span className="text-sky-600 dark:text-sky-400">build</span>();
            </span>
            <span className="block pl-4">
              <span className="text-sky-600 dark:text-sky-400">share</span>();
            </span>
            <span className="block">{"}"}</span>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function Hero({
  postCount,
  tagCount,
}: {
  postCount: number;
  tagCount: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] size-[420px] rounded-full bg-accent/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-10%] size-[320px] rounded-full bg-sky-400/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-28">
        <div className="rise">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            欢迎来到 xuxin 的小站
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            写下思考，
            <br />
            <span className="text-gradient">记录成长。</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg">
            {siteConfig.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/posts"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover hover:shadow-xl"
            >
              开始阅读
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
            >
              了解更多
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-8 text-sm text-muted">
            <div>
              <strong className="block text-2xl font-bold text-foreground">{postCount}</strong>
              篇文章
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <strong className="block text-2xl font-bold text-foreground">{tagCount}</strong>
              个话题
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <strong className="block text-2xl font-bold text-foreground">∞</strong>
              好奇心
            </div>
          </div>
        </div>

        <div className="rise animate-float [animation-delay:150ms]">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
