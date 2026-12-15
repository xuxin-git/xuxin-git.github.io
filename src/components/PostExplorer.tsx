"use client";

import { useMemo, useState } from "react";
import PostCard from "@/components/PostCard";
import type { PostMeta } from "@/lib/posts";

export default function PostExplorer({
  posts,
  tags,
}: {
  posts: PostMeta[];
  tags: { name: string; count: number }[];
}) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = !activeTag || post.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        [post.title, post.description, ...post.tags].some((value) =>
          value.toLowerCase().includes(q)
        );
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  const clear = () => {
    setQuery("");
    setActiveTag(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题、摘要或标签..."
            aria-label="搜索文章"
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-faint focus:border-accent focus:ring-2 focus:ring-accent/15"
          />
        </div>
        <p className="text-sm text-muted">
          共 <span className="font-semibold text-foreground">{filtered.length}</span> 篇文章
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTag === null
              ? "border-accent bg-accent text-white"
              : "border-border bg-card text-muted hover:border-accent/50 hover:text-accent"
          }`}
        >
          全部 <span className="opacity-70">{posts.length}</span>
        </button>
        {tags.map((tag) => (
          <button
            key={tag.name}
            type="button"
            onClick={() => setActiveTag(activeTag === tag.name ? null : tag.name)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTag === tag.name
                ? "border-accent bg-accent text-white"
                : "border-border bg-card text-muted hover:border-accent/50 hover:text-accent"
            }`}
          >
            #{tag.name} <span className="opacity-70">{tag.count}</span>
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {filtered.map((post, index) => (
            <PostCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-border py-20 text-center">
          <p className="text-4xl" aria-hidden="true">🔍</p>
          <p className="mt-4 text-sm text-muted">没有找到匹配的文章，换个关键词试试。</p>
          <button
            type="button"
            onClick={clear}
            className="mt-4 text-sm font-medium text-accent hover:underline"
          >
            清除筛选
          </button>
        </div>
      )}
    </div>
  );
}
