import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getAdjacentPosts, getPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const { newer, older } = getAdjacentPosts(slug);

  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/posts"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        返回文章列表
      </Link>

      <header className="mt-9 border-b border-border pb-10">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="size-1 rounded-full bg-border-strong" />
          <span>{post.readingTime} 分钟阅读</span>
          <span className="size-1 rounded-full bg-border-strong" />
          <span>{post.wordCount} 字</span>
        </div>
        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
          {post.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{post.description}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-accent-soft px-3 py-1 text-xs font-medium text-accent-ink"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 gap-12 lg:grid lg:grid-cols-[minmax(0,1fr)_210px]">
        <div className="prose min-w-0" dangerouslySetInnerHTML={{ __html: post.html }} />

        {post.headings.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                本文目录
              </p>
              <nav className="mt-4 space-y-1 border-l border-border">
                {post.headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`-ml-px block border-l-2 border-transparent py-1.5 text-sm leading-6 text-muted transition-colors hover:border-accent hover:text-accent ${
                      heading.level === 3 ? "pl-6" : "pl-4 font-medium"
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>

      <nav className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {newer ? (
          <Link
            href={`/posts/${newer.slug}`}
            className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-accent/50"
          >
            <span className="text-xs text-muted">← 更新的一篇</span>
            <p className="mt-2 line-clamp-2 text-sm font-semibold transition-colors group-hover:text-accent">
              {newer.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {older ? (
          <Link
            href={`/posts/${older.slug}`}
            className="group rounded-2xl border border-border bg-card p-5 text-right transition-all hover:border-accent/50"
          >
            <span className="text-xs text-muted">更早的一篇 →</span>
            <p className="mt-2 line-clamp-2 text-sm font-semibold transition-colors group-hover:text-accent">
              {older.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
