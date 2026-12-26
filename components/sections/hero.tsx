import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { profile, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <Heading as="h1" first="Full-stack" second="Developer" />
        <p className="reveal max-w-[480px] text-lg text-muted sm:text-justify sm:hyphens-auto">
          {profile.intro}
        </p>
      </div>

      <dl className="reveal flex flex-wrap gap-x-10 gap-y-6 sm:gap-x-12">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-muted uppercase">{label}</dt>
            <dd className="text-6xl leading-none font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <Link
        href="#contact"
        // Desktop usually shows the button on load, so it only fades out.
        className="reveal lg:[animation-name:none,reveal-out] flex items-center gap-2 self-start rounded-lg bg-orange px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Let&apos;s build something
        <ArrowDown aria-hidden className="size-5" />
      </Link>
    </section>
  );
}
