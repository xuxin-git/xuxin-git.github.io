import Link from "next/link";
import Hero from "@/components/Hero";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const latest = posts.filter((post) => post.slug !== featured?.slug).slice(0, 4);

  return (
    <>
      <Hero postCount={posts.length} tagCount={tags.length} />

      {featured && (
        <section className="mx-auto max-w-5xl px-5 pt-20 sm:px-8">
          <SectionHeading eyebrow="Featured" title="精选文章" />
          <Link
            href={`/posts/${featured.slug}`}
            className="group mt-8 block overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_60px_-32px_rgba(124,58,237,0.45)]"
          >
            <div className="relative h-44 overflow-hidden border-b border-border bg-gradient-to-br from-violet-500/20 via-fuchsia-400/10 to-sky-400/20 sm:h-52">
              <div className="grid-bg absolute inset-0 opacity-70" />
              <div className="absolute -right-10 -top-16 size-64 rounded-full bg-accent/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute -bottom-20 left-1/4 size-56 rounded-full bg-sky-400/20 blur-3xl" />
              <span className="absolute left-6 top-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-accent/30">
                编辑推荐
              </span>
              <span className="absolute bottom-6 right-6 font-mono text-6xl font-bold text-foreground/10">
                01
              </span>
            </div>
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-3 text-xs text-muted">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                <span className="size-1 rounded-full bg-border-strong" />
                <span>{featured.readingTime} 分钟阅读</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-2xl leading-8 text-muted">{featured.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                阅读全文
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-5xl px-5 pt-20 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Latest" title="最近更新" />
          <Link
            href="/posts"
            className="shrink-0 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            查看全部 →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {latest.map((post, index) => (
            <PostCard key={post.slug} post={post} index={index + 1} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pt-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/10 blur-3xl" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            About me
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">关于 xuxin</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{siteConfig.intro}</p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
          >
            更多关于我
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
