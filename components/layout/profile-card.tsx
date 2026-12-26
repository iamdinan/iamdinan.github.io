"use client";

import { CodeXml, Mail } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siGithub } from "simple-icons";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ExternalLink } from "@/components/ui/external-link";
import { profile } from "@/lib/content";

// simple-icons no longer ships the LinkedIn logo.
const linkedinPath =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.8-2.84-1.8 0-2.1 1.35-2.1 2.75V21h-4.5V9.75Z";

const socials = [
  { name: "GitHub", url: profile.github, path: siGithub.path },
  { name: "LinkedIn", url: profile.linkedin, path: linkedinPath },
];

const iconLinkStyles =
  "grid size-11 place-items-center rounded-lg text-orange transition-colors hover:bg-ink/5";

export function ProfileCard() {
  const isHome = usePathname() === "/";

  return (
    <aside
      aria-label="Profile"
      // On small screens the card would push inner pages down, so only show it on home.
      // Tablets are too wide for the tall card, so the photo moves beside the text.
      className={`${isHome ? "flex sm:grid" : "hidden"} relative mx-auto max-lg:reveal w-full flex-col items-center overflow-hidden rounded-2xl bg-white px-6 pt-6 pb-4 text-center text-ink sm:grid-cols-[auto_1fr] sm:justify-items-start sm:gap-x-8 sm:pb-6 sm:max-lg:text-left lg:sticky lg:top-6 lg:flex lg:max-w-[343px] lg:self-start lg:pt-8 lg:pb-7`}
    >
      <Image
        src="/profile.webp"
        alt="Dinan looking down a street lit with string lights at night"
        width={720}
        height={849}
        // Phones never show the photo on inner pages, so don't fetch it early there.
        preload={isHome}
        className="w-40 rounded-2xl sm:row-span-4 sm:w-[200px] lg:w-[min(240px,30svh)]"
      />

      <svg
        aria-hidden
        viewBox="0 0 200 90"
        fill="none"
        className="absolute -top-2 left-0 w-40 text-orange sm:w-[200px]"
      >
        <path
          d="M2 0c8 48 46 80 92 80s88-32 96-80"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="9 8"
        />
      </svg>

      <p className="mt-4 text-[2rem] leading-tight font-bold tracking-[-0.04em] sm:mt-0 lg:mt-6">
        {profile.name}
      </p>

      <div aria-hidden className="relative mt-3 h-20 w-full">
        <svg
          viewBox="0 0 150 80"
          fill="none"
          className="absolute top-0 -left-6 h-20 w-[150px] text-orange"
        >
          <path
            d="M0 72c62 6 112-14 140-50"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="9 8"
          />
        </svg>
        <span className="absolute top-0 left-[108px] grid size-9 place-items-center rounded-full bg-orange">
          <CodeXml className="size-5" />
        </span>
      </div>

      <p className="text-balance text-[#5c5d60]">{profile.tagline}</p>

      <ul className="mt-3 flex gap-2 sm:max-lg:-ml-2.5 lg:mt-5">
        {socials.map(({ name, url, path }) => (
          <li key={name} title={name}>
            <ExternalLink href={url} className={iconLinkStyles}>
              <BrandIcon path={path} className="size-6" />
              <span className="sr-only">{name}</span>
            </ExternalLink>
          </li>
        ))}
        <li title={profile.email}>
          <a href={`mailto:${profile.email}`} className={iconLinkStyles}>
            <Mail aria-hidden className="size-6" />
            <span className="sr-only">Email {profile.email}</span>
          </a>
        </li>
      </ul>
    </aside>
  );
}
