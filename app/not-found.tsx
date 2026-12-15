import type { Metadata } from "next";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-8 px-6 sm:items-center sm:text-center">
      <Heading as="h1" first="Page not" second="found" />
      <p className="text-muted">This page doesn&apos;t exist or has moved.</p>
      <Link
        href="/"
        className="rounded-lg bg-orange px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
