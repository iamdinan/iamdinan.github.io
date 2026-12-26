import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { profile, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="flex flex-col gap-10 sm:gap-12">
      <div className="flex flex-col gap-6">
        <Heading as="h1" first="Full-stack" second="Developer" />
        <p className="reveal text-muted sm:text-justify sm:text-lg sm:hyphens-auto lg:max-w-[480px]">
          {profile.intro}
        </p>
      </div>

      {/* Phones keep the stats on one row, so the numbers scale with the screen. */}
      <dl className="reveal flex max-w-sm justify-between gap-x-3 sm:max-w-none sm:justify-start sm:gap-x-12">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-xs text-muted uppercase max-sm:max-w-24 sm:text-sm">
              {label}
            </dt>
            <dd className="text-[clamp(2.25rem,12vw,3.75rem)] leading-none font-semibold">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <Link
        href="#contact"
        // Full width on phones, like the contact form's button.
        // Desktop usually shows it on load, so there it only fades out.
        className="reveal lg:[animation-name:none,reveal-out] flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90 sm:self-start"
      >
        Let&apos;s build something
        <ArrowDown aria-hidden className="size-5" />
      </Link>
    </section>
  );
}
