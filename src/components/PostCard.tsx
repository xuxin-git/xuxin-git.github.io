import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default function PostCard({
  post,
  index = 0,
}: {
  post: PostMeta;
  index?: number;
}) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_45px_-24px_rgba(124,58,237,0.45)] sm:p-7"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-accent via-fuchsia-500 to-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-4 flex items-center gap-3 text-xs text-muted">
        <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
        <span className="size-1 rounded-full bg-border-strong" />
        <span>{post.readingTime} 分钟阅读</span>
      </div>

      <h3 className="text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-xl">
        {post.title}
      </h3>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
        {post.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-accent-soft px-2 py-1 text-[11px] font-medium text-accent-ink"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
        <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
        <span className="flex items-center gap-1 font-medium transition-all group-hover:gap-2 group-hover:text-accent">
          阅读全文
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
