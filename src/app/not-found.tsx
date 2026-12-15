import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center px-5 text-center">
      <p className="text-gradient text-8xl font-bold tracking-tighter sm:text-9xl">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">这里什么也没有</h1>
      <p className="mt-3 text-sm text-muted">你访问的页面可能已经搬家，或者从未存在过。</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover"
      >
        回到首页
      </Link>
    </div>
  );
}
