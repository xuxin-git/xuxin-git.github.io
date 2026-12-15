import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-9 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. 用代码与文字记录生活。
        </p>
        <div className="flex items-center gap-5">
          <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <Link href="/posts" className="transition-colors hover:text-accent">
            文章
          </Link>
        </div>
      </div>
    </footer>
  );
}
