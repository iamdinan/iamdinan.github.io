import {
  ArrowRight,
  Layers,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { profile } from "@/lib/content";

const stats = [
  { value: "30+", label: "Projects" },
  { value: "1+", label: "Years of experience" },
];

type TileProps = {
  href: string;
  className: string;
  icon: LucideIcon;
  pattern: string;
  label: string;
};

function Tile({ href, className, icon: Icon, pattern, label }: TileProps) {
  return (
    <Link
      href={href}
      // Desktop shows the tiles on load, so they only fade out.
      className={`reveal lg:[animation-name:none,reveal-out] group relative flex min-h-[210px] flex-col justify-between gap-8 overflow-hidden rounded-lg p-5 text-ink ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 380 210"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 size-full text-ink/15"
      >
        <path d={pattern} stroke="currentColor" strokeWidth="3" />
      </svg>
      <Icon aria-hidden className="relative size-9" />
      <span className="relative flex items-end justify-between gap-4">
        <span className="text-xl leading-tight font-semibold uppercase sm:text-2xl">
          {label}
        </span>
        <span className="grid size-9 shrink-0 place-items-center rounded-md border border-ink transition-colors group-hover:bg-ink group-hover:text-white">
          <ArrowRight aria-hidden className="size-5" />
        </span>
      </span>
    </Link>
  );
}

export function Hero() {
  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <Heading as="h1" first="Full-stack" second="Developer" />
        <p className="reveal max-w-[480px] text-lg text-muted">{profile.intro}</p>
      </div>

      <dl className="reveal flex flex-wrap gap-x-10 gap-y-6 sm:gap-x-12">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-muted uppercase">{label}</dt>
            <dd className="text-6xl leading-none font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-5 sm:grid-cols-[2fr_3fr]">
        <Tile
          href="/services"
          className="bg-orange"
          icon={Layers}
          pattern="M-10 60c60-50 110 20 90 70s60 70 110 20 20-110 90-110 60 90 120 60M-10 130c50-30 70 20 60 90M230-10c-20 50 40 60 80 40s60-30 90-20"
          label="What I offer"
        />
        <Tile
          href="/stack"
          className="bg-lime"
          icon={PanelsTopLeft}
          pattern="M-10 120 50 40l30 110 60-120 40 150 60-130 40 90 50-120 70 110M-10 200l70-50 50 70 80-60 60 60 70-70 80 60"
          label="Tech stack"
        />
      </div>
    </section>
  );
}
