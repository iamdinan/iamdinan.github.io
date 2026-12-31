import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-8 px-6 sm:items-center sm:text-center">
      <h1 className="reveal text-[calc((100vw-3rem)/12.2)] leading-none font-bold uppercase sm:text-[min(8vw,3.25rem)] xl:text-[4rem]">
        <span className="sm:block">Page not </span>
        <span className="text-faded sm:block">found</span>
      </h1>
      <p className="text-muted">This page doesn&apos;t exist or has moved.</p>
      <Link
        href="/"
        className="rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
