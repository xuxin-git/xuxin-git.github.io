import type { Metadata } from "next";
import PostExplorer from "@/components/PostExplorer";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "文章",
  description: "xuxin 的所有文章 —— 技术、设计、生活与思考。",
};

export default function PostsPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
          Archive
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">所有文章</h1>
        <p className="mt-4 max-w-xl leading-8 text-muted">
          这里收录了我写下的 {posts.length} 篇记录。可以按标签筛选，也可以直接搜索关键词。
        </p>
      </header>

      <div className="mt-12">
        <PostExplorer posts={posts} tags={tags} />
      </div>
    </div>
  );
}
